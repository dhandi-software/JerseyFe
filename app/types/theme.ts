export type StorefrontTheme = "dark" | "light";

export interface ThemeContextValue {
    theme: StorefrontTheme;
    isDark: boolean;
    isLight: boolean;
    setTheme: (theme: StorefrontTheme) => void;
    toggleTheme: () => void;
}
