import { createContext, ReactNode, useContext, useState } from "react"
import { darkTheme, lightTheme } from "./Colors"

const themes = {
    dark: darkTheme,
    light: lightTheme
}

type ThemeMode = keyof typeof themes

interface ThemeContextData {
    mode: ThemeMode,
    theme: typeof darkTheme,
    changeTheme: (t: ThemeMode) => void
}

const ThemeContext = createContext<ThemeContextData | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [mode, setMode] = useState<ThemeMode>("light")

    const changeTheme = (t: ThemeMode) => setMode(t)

    return (
        <ThemeContext.Provider value={{ mode, theme: themes[mode], changeTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}

export function useAppTheme():ThemeContextData {
    const ctx = useContext(ThemeContext)
    if (ctx == null) throw new Error("useAppTheme deve ser usado dentro do ThemeProvider")
    return ctx
}