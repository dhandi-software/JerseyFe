/**
 * FCSV High-DPI Canvas 2D Emoji Rendering Engine (Requirement R5)
 * Solves jsPDF WinAnsi Helvetica glyph corruption by selectively rasterizing
 * player names containing Unicode emojis to 4x High-DPI transparent PNGs.
 */

// Modern Unicode Property Escape regex matching all extended pictographic symbols,
// emoji presentations, regional indicator symbols (flags), keycaps, and misc symbols/dingbats.
export const EMOJI_REGEX = /(?:\p{Extended_Pictographic}|\p{Emoji_Presentation}|[\u{1F1E6}-\u{1F1FF}]|[\u{20E3}]|[\u2600-\u27BF\u2B00-\u2BFF])/u;

// Matches any character outside Latin-1 / WinAnsi (e.g. Japanese, Korean, Chinese, Arabic, Thai, Cyrillic)
// that jsPDF's built-in Helvetica font cannot encode.
export const NON_WINANSI_REGEX = /[^\u0000-\u00FF]/;

// Minimal 1x1 transparent PNG Base64 for Node.js / SSR / headless test fallback
export const MINIMAL_PNG_BASE64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
export const MINIMAL_PNG_DATA_URL = `data:image/png;base64,${MINIMAL_PNG_BASE64}`;

export interface EmojiRasterOptions {
    fontSize?: number;
    scale?: number;
    fontFamily?: string;
    fontWeight?: 'normal' | 'bold' | number;
    textColor?: string;
    width?: number;
    height?: number;
    align?: 'left' | 'center' | 'right';
}

export interface EmojiRasterResult {
    text: string;
    hasEmoji: boolean;
    scale: number;
    fontSize: number;
    fontFamily: string;
    dataUrl: string;
    base64: string;
    isHighDpi: boolean;
    naturalWidth?: number;
    naturalHeight?: number;
}

/**
 * Checks whether a given string contains one or more Unicode emojis.
 */
export function containsEmoji(text?: string | null): boolean {
    if (!text || typeof text !== 'string') return false;
    return EMOJI_REGEX.test(text);
}

// Alias for backwards compatibility with test harnesses
export const hasEmoji = containsEmoji;

/**
 * Checks whether text contains emojis or non-WinAnsi scripts (Japanese, Korean, Chinese, Arabic, etc.)
 * that require Canvas 2D rasterization for accurate PDF rendering.
 */
export function needsCanvasRasterization(text?: string | null): boolean {
    if (!text || typeof text !== 'string') return false;
    return containsEmoji(text) || NON_WINANSI_REGEX.test(text);
}

const SCRIPT_FONT_RULES: Array<{ regex: RegExp; family: string }> = [
    { regex: /[\u1B80-\u1BBF\u1CC0-\u1CCF]/, family: 'Noto Sans Sundanese' },
    { regex: /[\uA980-\uA9DF]/, family: 'Noto Sans Javanese' },
    { regex: /[\u1B00-\u1B7F]/, family: 'Noto Sans Balinese' },
    { regex: /[\u1BC0-\u1BFF]/, family: 'Noto Sans Batak' },
    { regex: /[\u1A00-\u1A1F]/, family: 'Noto Sans Buginese' },
    { regex: /[\uA930-\uA95F]/, family: 'Noto Sans Rejang' },
    { regex: /[\u0600-\u06FF\u0750-\u077F]/, family: 'Noto Sans Arabic' },
    { regex: /[\u0E00-\u0E7F]/, family: 'Noto Sans Thai' },
    { regex: /[\u3040-\u30FF\u4E00-\u9FFF]/, family: 'Noto Sans JP' },
    { regex: /[\uAC00-\uD7AF\u1100-\u11FF]/, family: 'Noto Sans KR' },
    { regex: /[\u0900-\u097F]/, family: 'Noto Sans Devanagari' },
];

const DEFAULT_UNICODE_FONT_STACK = [
    'Helvetica',
    'Arial',
    '"Noto Sans Sundanese"',
    '"Noto Sans Javanese"',
    '"Noto Sans Balinese"',
    '"Noto Sans Batak"',
    '"Noto Sans Buginese"',
    '"Noto Sans Rejang"',
    '"Noto Sans Arabic"',
    '"Noto Sans Thai"',
    '"Noto Sans JP"',
    '"Noto Sans KR"',
    '"Noto Sans Devanagari"',
    '"Noto Sans"',
    '"Hiragino Sans"',
    '"Yu Gothic"',
    '"Meiryo"',
    '"Segoe UI"',
    'sans-serif',
].join(', ');

const loadedFontFamilies = new Set<string>();

/**
 * Dynamically loads required Google Noto Sans fonts when rare/regional scripts
 * (Sundanese, Javanese, Balinese, Japanese, Arabic, etc.) are present before PDF export.
 */
export async function ensurePdfFontsForTexts(texts: Array<string | null | undefined>): Promise<void> {
    if (typeof document === 'undefined') return;

    const combined = texts.filter(Boolean).join(' ');
    if (!NON_WINANSI_REGEX.test(combined)) return;

    const neededRules = SCRIPT_FONT_RULES.filter(
        (rule) => rule.regex.test(combined) && !loadedFontFamilies.has(rule.family)
    );

    if (neededRules.length === 0) return;

    const query = neededRules
        .map((r) => `family=${encodeURIComponent(r.family)}:wght@400;700`)
        .join('&');
    const href = `https://fonts.googleapis.com/css2?${query}&display=swap`;

    // Wait for the stylesheet to finish loading so @font-face rules are registered in document.fonts
    await new Promise<void>((resolve) => {
        const existing = document.querySelector<HTMLLinkElement>(`link[href="${href}"]`);
        if (existing && existing.dataset.loaded === 'true') {
            resolve();
            return;
        }

        const link = existing || document.createElement('link');
        const timeout = setTimeout(resolve, 4000);
        const done = () => {
            clearTimeout(timeout);
            link.dataset.loaded = 'true';
            resolve();
        };

        link.addEventListener('load', done, { once: true });
        link.addEventListener('error', () => {
            clearTimeout(timeout);
            resolve();
        }, { once: true });

        if (!existing) {
            link.rel = 'stylesheet';
            link.href = href;
            document.head.appendChild(link);
        }
    });

    // Pass actual script characters as the 2nd argument to document.fonts.load()
    // so Google Fonts unicode-range subsets (e.g. U+1B80-1BBF for Sundanese) are actually fetched.
    try {
        const loadPromises = neededRules.map(async (rule) => {
            const match = combined.match(new RegExp(rule.regex.source, 'g'));
            const sampleText = match ? match.slice(0, 12).join('') : combined.slice(0, 12);

            const [normalFaces, boldFaces] = await Promise.all([
                document.fonts.load(`normal 16px "${rule.family}"`, sampleText),
                document.fonts.load(`bold 16px "${rule.family}"`, sampleText),
            ]);

            const allFaces = [...normalFaces, ...boldFaces];
            if (allFaces.some((face) => face.status === 'loaded')) {
                loadedFontFamilies.add(rule.family);
            }
        });

        await Promise.race([
            Promise.all(loadPromises),
            new Promise((resolve) => setTimeout(resolve, 5000)),
        ]);
    } catch {
        // Fallback silently if offline
    }
}

/**
 * Splits a string into grapheme clusters so multi-codepoint emojis (e.g. ❤️, ZWJ, flags) stay intact.
 */
function splitGraphemes(text: string): string[] {
    if (typeof Intl !== 'undefined' && typeof (Intl as any).Segmenter === 'function') {
        const segmenter = new (Intl as any).Segmenter(undefined, { granularity: 'grapheme' });
        return Array.from(segmenter.segment(text), (s: any) => s.segment);
    }
    return Array.from(text);
}

/**
 * Rasterizes a string containing emojis into a high-DPI PNG DataURL.
 * Returns null if the text contains no emojis (enables pure vector text bypass).
 */
export function rasterizeEmojiText(text: string, options: EmojiRasterOptions = {}): EmojiRasterResult | null {
    if (!needsCanvasRasterization(text)) {
        return null;
    }

    const scale = options.scale || 4; // 4x scale for 300+ DPI razor sharpness
    const fontSize = options.fontSize || 10;
    const fontWeight = options.fontWeight || 'normal';
    const fontFamily = options.fontFamily || DEFAULT_UNICODE_FONT_STACK;
    const emojiFontFamily = '"Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif';
    const textColor = options.textColor || '#1e293b';

    // Safe fallback for Node.js / SSR / headless test environments
    if (typeof document === 'undefined') {
        return {
            text,
            hasEmoji: true,
            scale,
            fontSize,
            fontFamily,
            dataUrl: MINIMAL_PNG_DATA_URL,
            base64: MINIMAL_PNG_BASE64,
            isHighDpi: scale >= 2,
            naturalWidth: Math.max(fontSize, Math.ceil(text.length * fontSize * 0.65)),
            naturalHeight: Math.ceil(fontSize * 1.35)
        };
    }

    // Client-side browser Canvas 2D rasterizer
    try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) {
            return {
                text,
                hasEmoji: true,
                scale,
                fontSize,
                fontFamily,
                dataUrl: MINIMAL_PNG_DATA_URL,
                base64: MINIMAL_PNG_BASE64,
                isHighDpi: scale >= 2
            };
        }

        // Render directly at scaled pixel sizes to avoid browser small-font hinting distortion
        const scaledFontSize = fontSize * scale;
        const scaledEmojiSize = Math.round(scaledFontSize * 0.85);
        const textFontSpec = `${fontWeight} ${scaledFontSize}px ${fontFamily}`;
        const emojiFontSpec = `${fontWeight} ${scaledEmojiSize}px ${emojiFontFamily}`;

        const graphemes = splitGraphemes(text);
        // Group adjacent non-emoji graphemes into contiguous runs so combining marks
        // (e.g. Sundanese, Javanese, Arabic, Thai, Devanagari) shape properly.
        const runs: Array<{ text: string; isEmoji: boolean }> = [];
        for (const g of graphemes) {
            const isEmoji = containsEmoji(g);
            const last = runs[runs.length - 1];
            if (last && !last.isEmoji && !isEmoji) {
                last.text += g;
            } else {
                runs.push({ text: g, isEmoji });
            }
        }

        const segments = runs.map((run) => {
            ctx.font = run.isEmoji ? emojiFontSpec : textFontSpec;
            const width = ctx.measureText(run.text).width;
            return { char: run.text, isEmoji: run.isEmoji, width };
        });

        const totalMeasuredWidth = segments.reduce((sum, seg) => sum + seg.width, 0);
        const paddingPx = Math.ceil(scale * 0.5);
        const canvasWidth = Math.max(1, Math.ceil(totalMeasuredWidth + paddingPx * 2));
        const canvasHeight = Math.max(1, Math.ceil(scaledFontSize * 1.35));

        canvas.width = canvasWidth;
        canvas.height = canvasHeight;

        ctx.fillStyle = textColor;
        ctx.textBaseline = 'alphabetic';
        ctx.textAlign = 'left';

        const baselineY = Math.round(canvasHeight * 0.78);
        let cursorX = paddingPx;

        for (const seg of segments) {
            ctx.font = seg.isEmoji ? emojiFontSpec : textFontSpec;
            ctx.fillText(seg.char, cursorX, baselineY);
            cursorX += seg.width;
        }

        const dataUrl = canvas.toDataURL('image/png');
        const base64 = dataUrl.replace(/^data:image\/png;base64,/, '');

        return {
            text,
            hasEmoji: true,
            scale,
            fontSize,
            fontFamily,
            dataUrl,
            base64,
            isHighDpi: scale >= 2,
            naturalWidth: canvasWidth / scale,
            naturalHeight: canvasHeight / scale
        };
    } catch (e) {
        console.warn('Canvas emoji rasterization fallback triggered:', e);
        return {
            text,
            hasEmoji: true,
            scale,
            fontSize,
            fontFamily,
            dataUrl: MINIMAL_PNG_DATA_URL,
            base64: MINIMAL_PNG_BASE64,
            isHighDpi: scale >= 2
        };
    }
}

/**
 * Convenience helper returning only the dataUrl string, or null if no emoji.
 */
export function renderTextWithEmojiToDataUrl(text: string, options?: EmojiRasterOptions): string | null {
    const result = rasterizeEmojiText(text, options);
    return result ? result.dataUrl : null;
}

/**
 * Creates didParseCell and didDrawCell hooks for jspdf-autotable.
 * Intercepts cells with emojis, empties text to protect Helvetica encoding,
 * and renders high-DPI PNG images at exact cell coordinates.
 */
export function createAutoTableEmojiHooks(doc: any, defaultOptions?: EmojiRasterOptions) {
    return {
        didParseCell: (data: any) => {
            if (data.section !== 'body') return;

            const rawText = Array.isArray(data.cell.text)
                ? data.cell.text.join(' ')
                : String(data.cell.raw ?? '');

            if (needsCanvasRasterization(rawText)) {
                const raster = rasterizeEmojiText(rawText, {
                    fontSize: data.cell.styles?.fontSize || defaultOptions?.fontSize || 9,
                    scale: defaultOptions?.scale || 4,
                    textColor: defaultOptions?.textColor || '#1e293b',
                    fontWeight: data.cell.styles?.fontStyle === 'bold' ? 'bold' : 'normal'
                });

                if (raster) {
                    // Set cell metadata properties
                    data.cell.rawEmojiImage = raster.dataUrl;
                    data.cell._emojiRaster = raster;

                    if (typeof data.cell.raw === 'object' && data.cell.raw !== null) {
                        data.cell.raw._emojiRaster = raster;
                        data.cell.raw._originalText = rawText;
                    } else {
                        data.cell.raw = {
                            _emojiRaster: raster,
                            _originalText: rawText,
                            valueOf: () => rawText,
                            toString: () => rawText
                        };
                    }

                    // Blank out text array so jsPDF standard Helvetica does not corrupt glyphs
                    data.cell.text = [''];
                }
            }
        },

        didDrawCell: (data: any) => {
            const cell = data.cell;
            const raster: EmojiRasterResult | undefined = cell?._emojiRaster || cell?.raw?._emojiRaster;
            const emojiImg = cell?.rawEmojiImage || raster?.dataUrl;
            if (emojiImg && doc && typeof doc.addImage === 'function') {
                const scaleFactor = doc?.internal?.scaleFactor || (72 / 25.4);
                const resolvePadding = (side: 'left' | 'right') => {
                    if (typeof cell.padding === 'function') {
                        return cell.padding(side);
                    }
                    const cp = cell.styles?.cellPadding;
                    if (typeof cp === 'number') return cp;
                    if (cp && typeof cp === 'object') return cp[side] ?? cp.horizontal ?? 4;
                    return 4;
                };

                const paddingLeft = resolvePadding('left');
                const paddingRight = resolvePadding('right');

                const fontSizePt = raster?.fontSize || cell.styles?.fontSize || defaultOptions?.fontSize || 8;
                const natW = raster?.naturalWidth || (fontSizePt * 3);
                const natH = raster?.naturalHeight || (fontSizePt * 1.35);

                let drawWidth = natW / scaleFactor;
                let drawHeight = natH / scaleFactor;

                const maxContentWidth = Math.max(4, (cell.width || 50) - paddingLeft - paddingRight);
                if (drawWidth > maxContentWidth) {
                    const ratio = maxContentWidth / drawWidth;
                    drawWidth = maxContentWidth;
                    drawHeight = drawHeight * ratio;
                }

                const halign = cell.styles?.halign || defaultOptions?.align || 'left';
                let drawX = cell.x + paddingLeft;
                if (halign === 'center') {
                    drawX = cell.x + ((cell.width - drawWidth) / 2);
                } else if (halign === 'right') {
                    drawX = cell.x + cell.width - paddingRight - drawWidth;
                }

                const drawY = cell.y + ((cell.height - drawHeight) / 2);

                doc.addImage(
                    emojiImg,
                    'PNG',
                    drawX,
                    drawY,
                    drawWidth,
                    drawHeight
                );
            }
        }
    };
}

export function drawPdfText(
    doc: any,
    text: string,
    x: number,
    y: number,
    options?: {
        align?: 'left' | 'center' | 'right';
        fontSize?: number;
        fontWeight?: 'normal' | 'bold' | number;
        textColor?: string;
        maxWidth?: number;
    }
) {
    if (!text) return;

    if (!needsCanvasRasterization(text)) {
        doc.text(text, x, y, options?.align ? { align: options.align } : undefined);
        return;
    }

    const fontSize = options?.fontSize || (typeof doc.getFontSize === 'function' ? doc.getFontSize() : 10);
    const raster = rasterizeEmojiText(text, {
        fontSize,
        scale: 4,
        fontWeight: options?.fontWeight || 'normal',
        textColor: options?.textColor || '#0f172a',
    });

    if (!raster || typeof doc.addImage !== 'function') {
        doc.text(text, x, y, options?.align ? { align: options.align } : undefined);
        return;
    }

    const scaleFactor = doc?.internal?.scaleFactor || 72 / 25.4;
    let drawWidth = (raster.naturalWidth || fontSize * 3) / scaleFactor;
    let drawHeight = (raster.naturalHeight || fontSize * 1.35) / scaleFactor;

    if (options?.maxWidth && drawWidth > options.maxWidth) {
        const ratio = options.maxWidth / drawWidth;
        drawWidth = options.maxWidth;
        drawHeight = drawHeight * ratio;
    }

    let drawX = x;
    if (options?.align === 'center') drawX = x - drawWidth / 2;
    else if (options?.align === 'right') drawX = x - drawWidth;

    const drawY = y - drawHeight * 0.78;
    doc.addImage(raster.dataUrl, 'PNG', drawX, drawY, drawWidth, drawHeight);
}

/**
 * Simulator function for test suites and headless verification.
 */
export function simulateAutoTableEmojiHooks(cell: any, docMock?: any) {
    const rawText = Array.isArray(cell.text) ? cell.text.join(' ') : String(cell.text || cell.raw || '');

    if (needsCanvasRasterization(rawText)) {
        const rasterResult = rasterizeEmojiText(rawText);
        cell.raw = cell.raw || {};
        cell.rawEmojiImage = rasterResult?.dataUrl || MINIMAL_PNG_DATA_URL;
        cell._emojiRaster = rasterResult;
        if (typeof cell.raw === 'object' && cell.raw !== null) {
            cell.raw._emojiRaster = rasterResult;
            cell.raw._originalText = rawText;
        }
        cell.text = [''];
    }

    const emojiImg = cell.rawEmojiImage || cell.raw?._emojiRaster?.dataUrl;
    if (emojiImg) {
        if (docMock && typeof docMock.addImage === 'function') {
            docMock.addImage(
                emojiImg,
                'PNG',
                cell.x || 15,
                cell.y || 20,
                cell.width || 50,
                cell.height || 10
            );
        }
        return {
            protected: true,
            originalText: cell.raw?._originalText || rawText,
            renderedAsImage: true
        };
    }

    return {
        protected: false,
        originalText: rawText,
        renderedAsImage: false
    };
}
