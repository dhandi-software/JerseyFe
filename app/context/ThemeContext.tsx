import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from "react";
import type { StorefrontTheme, ThemeContextValue } from "~/types/theme";

const STORAGE_KEY = "fcsv_storefront_theme";

const DEFAULT_THEME_VALUE: ThemeContextValue = {
    theme: "dark",
    isDark: true,
    isLight: false,
    setTheme: () => {},
    toggleTheme: () => {},
};

const ThemeContext = createContext<ThemeContextValue>(DEFAULT_THEME_VALUE);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setThemeState] = useState<StorefrontTheme>("dark");

    useEffect(() => {
        if (typeof window === "undefined") return;
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved === "light" || saved === "dark") {
            setThemeState(saved);
        }
    }, []);

    useEffect(() => {
        if (typeof document === "undefined") return;
        document.documentElement.dataset.storefrontTheme = theme;
        return () => {
            delete document.documentElement.dataset.storefrontTheme;
        };
    }, [theme]);

    const setTheme = useCallback((next: StorefrontTheme) => {
        setThemeState(next);
        if (typeof window !== "undefined") {
            window.localStorage.setItem(STORAGE_KEY, next);
        }
    }, []);

    const toggleTheme = useCallback(() => {
        setThemeState((prev) => {
            const next: StorefrontTheme = prev === "dark" ? "light" : "dark";
            if (typeof window !== "undefined") {
                window.localStorage.setItem(STORAGE_KEY, next);
            }
            return next;
        });
    }, []);

    const value = useMemo<ThemeContextValue>(
        () => ({
            theme,
            isDark: theme === "dark",
            isLight: theme === "light",
            setTheme,
            toggleTheme,
        }),
        [theme, setTheme, toggleTheme],
    );

    return (
        <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
    );
}

export function useThemeContext(): ThemeContextValue {
    return useContext(ThemeContext);
}
