import { useThemeContext } from "~/context/ThemeContext";
import type { ThemeContextValue } from "~/types/theme";

export function useTheme(): ThemeContextValue {
    return useThemeContext();
}
