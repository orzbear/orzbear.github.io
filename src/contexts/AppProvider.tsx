import { useEffect, useState, type ReactNode } from "react"
import { AppContext, type Lang, type Theme } from "./AppContext"

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(
    () => (localStorage.getItem("theme") as Theme) || "light",
  )
  const [lang, setLang] = useState<Lang>(
    () => (localStorage.getItem("lang") as Lang) || "en",
  )

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
    localStorage.setItem("theme", theme)
  }, [theme])

  useEffect(() => {
    localStorage.setItem("lang", lang)
  }, [lang])

  return (
    <AppContext.Provider
      value={{
        theme,
        lang,
        toggleTheme: () => setTheme((current) => current === "light" ? "dark" : "light"),
        toggleLang: () => setLang((current) => current === "en" ? "zh" : "en"),
      }}
    >
      {children}
    </AppContext.Provider>
  )
}
