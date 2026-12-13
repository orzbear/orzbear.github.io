import { createContext } from "react"

export type Theme = "light" | "dark"
export type Lang = "en" | "zh"

export interface AppContextValue {
  theme: Theme
  lang: Lang
  toggleTheme: () => void
  toggleLang: () => void
}

export const AppContext = createContext<AppContextValue>({
  theme: "light",
  lang: "en",
  toggleTheme: () => {},
  toggleLang: () => {},
})
