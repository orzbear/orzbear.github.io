import writingsRaw from "@/data/writings.json"
import type { Writing } from "@/types/writing"
import { Link } from "react-router-dom"
import Accordion from "@/components/Accordion"

type ResearchArea = { title: string; description: string; ids: string[] }

const areas: ResearchArea[] = [
  {
    title: "Political Communication",
    description: "How political actors frame social questions, shape public opinion, and produce polarization through language and media.",
    ids: ["rational-loathing", "social-media-economic-voting", "electoral-systems"],
  },
  {
    title: "Asia-Pacific",
    description: "Politics, security, and technology policy across Australia, Taiwan, China, and the wider Indo-Pacific.",
    ids: ["taiwan-defence-deadlock", "taiwan-unreliable-washington", "takaichi-tech-sovereignty-cross-strait"],
  },
  {
    title: "Computational Social Science Methods",
    description: "Text-as-data, information theory, AI systems, and data visualization for studying institutions and social systems.",
    ids: ["semantic-code-architecture", "uyghur-nationalism-xinjiang-policy"],
  },
]

function Entry({ writing }: { writing: Writing }) {
  const destination = writing.link && writing.link !== "#" ? writing.link : `/writings/${writing.id}`
  const external = destination.startsWith("http")

  return (
    <li className="border-t border-ash" style={{ padding: "18px 0" }}>
      {external ? (
        <a href={destination} target="_blank" rel="noreferrer" className="text-charcoal no-underline">
          {writing.title} <span style={{ fontSize: "75%" }}>&#8599;</span>
        </a>
      ) : (
        <Link to={destination} className="text-charcoal no-underline">{writing.title}</Link>
      )}
      {writing.publication && <span className="block text-stone" style={{ fontSize: "13px", marginTop: "5px" }}>{writing.publication}</span>}
    </li>
  )
}

function FeaturedResearch() {
  return (
    <article className="border-t border-ash" style={{ padding: "24px 0 32px" }}>
      <div className="flex flex-col gap-2">
        <span className="text-stone" style={{ fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.08em" }}>
          Conference presentation · AuPSA 2026
        </span>
        <h2 className="font-blanco text-charcoal font-normal" style={{ fontSize: "22px", lineHeight: 1.4 }}>
          Weaponizing the Agenda? Policy Domains, Partisan Hostility, and Affective Polarisation in the Australian Parliament (2010–2025)
        </h2>
        <p className="text-graphite max-w-reading" style={{ fontSize: "16px", lineHeight: 1.6, marginTop: "8px" }}>
          This paper examines how partisan hostility varies across policy domains and between government and opposition representatives in the Australian House of Representatives. It analyses 160,577 reconstructed speaking turns using LLM-assisted annotation, human validation, information-theoretic measures, logistic regression, and design-based measurement-error correction.
        </p>
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-stone" style={{ fontSize: "13px", marginTop: "8px" }}>
          <span>Political communication</span>
          <span>·</span>
          <span>Affective polarisation</span>
          <span>·</span>
          <span>Computational text analysis</span>
        </div>
      </div>
    </article>
  )
}

export default function Research() {
  const writings = writingsRaw as Writing[]

  return (
    <div className="py-20 max-w-[760px] mx-auto">
      <h1 className="font-blanco text-charcoal font-normal" style={{ fontSize: "28px", lineHeight: 1.4, marginBottom: "40px" }}>
        Research
      </h1>
      <p className="text-graphite max-w-reading" style={{ fontSize: "18px", lineHeight: 1.5, marginBottom: "56px" }}>
        I study political communication, Asia-Pacific politics, and the institutions and technologies that shape public life. My work combines social-science questions with computational methods, data, and software.
      </p>

      <section style={{ marginBottom: "64px" }}>
        <div className="text-stone" style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "8px" }}>
          Featured research
        </div>
        <FeaturedResearch />
      </section>

      <div>
        <div className="text-stone" style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "4px" }}>
          Research by topic
        </div>
      {areas.map((area) => {
        const entries = area.ids.map((id) => writings.find((writing) => writing.id === id)).filter((writing): writing is Writing => Boolean(writing))
        return (
          <Accordion key={area.title} title={area.title}>
            <div style={{ paddingBottom: "28px" }}>
              <p className="text-graphite max-w-reading" style={{ fontSize: "16px", lineHeight: 1.5, marginBottom: "24px" }}>{area.description}</p>
              <ul className="list-none p-0 m-0">{entries.map((writing) => <Entry key={writing.id} writing={writing} />)}</ul>
            </div>
          </Accordion>
        )
      })}
      </div>
    </div>
  )
}
