import { useEffect } from "react"
import { useLocation } from "react-router-dom"

const site = "https://orzbear.github.io"

const pages: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Cho-Han Hsiung | Computational Social Scientist",
    description: "Computational social science research on political communication, Asia-Pacific politics, public policy, and AI methods.",
  },
  "/about": {
    title: "About | Cho-Han Hsiung",
    description: "About Cho-Han Hsiung, a software engineer and policy analyst working across applied AI, Asian security, and technology policy.",
  },
  "/research": {
    title: "Research | Cho-Han Hsiung",
    description: "Research by Cho-Han Hsiung on political communication, Asia-Pacific politics, and computational social science methods.",
  },
  "/datasets": {
    title: "Datasets | Cho-Han Hsiung",
    description: "Datasets and research resources by Cho-Han Hsiung, forthcoming as they are prepared for public release.",
  },
  "/software": {
    title: "Software | Cho-Han Hsiung",
    description: "Research software, computational policy applications, and AI systems by Cho-Han Hsiung.",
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
    const page = pages[pathname] ?? (pathname.startsWith("/software/") || pathname.startsWith("/projects/")
      ? { title: "Software | Cho-Han Hsiung", description: "Research software and computational applications by Cho-Han Hsiung." }
      : pathname.startsWith("/writings/")
        ? { title: "Writing | Cho-Han Hsiung", description: "Policy and technology writing by Cho-Han Hsiung." }
        : pages["/"])
    const normalizedPath = pathname.startsWith("/projects")
      ? pathname.replace(/^\/projects/, "/software")
      : pathname
    const canonical = `${site}${normalizedPath === "/" ? "/" : normalizedPath.replace(/\/$/, "")}`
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
