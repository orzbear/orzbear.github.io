import { useEffect } from "react"
import { useLocation } from "react-router-dom"

const site = "https://orzbear.github.io"

const pages: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Cho-Han Hsiung | Software Engineer & Policy Analyst",
    description: "Software engineering, applied AI, research, and technology policy by Cho-Han Hsiung.",
  },
  "/about": {
    title: "About | Cho-Han Hsiung",
    description: "About Cho-Han Hsiung, a software engineer and policy analyst working across applied AI, Asian security, and technology policy.",
  },
  "/research": {
    title: "Research | Cho-Han Hsiung",
    description: "Research by Cho-Han Hsiung on Asian security, geopolitics, technology policy, and computational social science.",
  },
  "/projects": {
    title: "Projects | Cho-Han Hsiung",
    description: "Selected software, AI, data science, and policy projects by Cho-Han Hsiung.",
  },
  "/writing": {
    title: "Writing | Cho-Han Hsiung",
    description: "Policy, technology, and political analysis writing by Cho-Han Hsiung.",
  },
}

function setMeta(attribute: "name" | "property", key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement("meta")
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.content = content
}

export default function Seo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = pages[pathname] ?? (pathname.startsWith("/projects/")
      ? { title: "Project | Cho-Han Hsiung", description: "A selected project by Cho-Han Hsiung." }
      : pathname.startsWith("/writings/")
        ? { title: "Writing | Cho-Han Hsiung", description: "Policy and technology writing by Cho-Han Hsiung." }
        : pages["/"])
    const canonical = `${site}${pathname === "/" ? "/" : pathname.replace(/\/$/, "")}`
    document.title = page.title
    setMeta("name", "description", page.description)
    setMeta("property", "og:title", page.title)
    setMeta("property", "og:description", page.description)
    setMeta("property", "og:url", canonical)
    const link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]') ?? document.head.appendChild(document.createElement("link"))
    link.rel = "canonical"
    link.href = canonical
  }, [pathname])

  return null
}
