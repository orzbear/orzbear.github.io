import raw from "@/data/projects.json"
import type { Project } from "@/types/project"
import { Link } from "react-router-dom"
import ProjectPreview from "@/components/ProjectPreview"
import Accordion from "@/components/Accordion"

const groups = [
  { title: "Computational Social Science", description: "Tools for building transparent, reproducible workflows for computational text research and social-science evidence.", slugs: ["politext-annotate"] },
  { title: "Web Applications", description: "Public-facing applications that turn complex policy and planning questions into usable tools.", slugs: ["au-macro-report", "campmate"] },
  { title: "Machine Learning & AI", description: "Systems exploring retrieval, language models, and computational approaches to software and knowledge.", slugs: ["semantic-code-architecture"] },
]

function SoftwareItem({ project }: { project: Project }) {
  const images = project.images?.length ? project.images : project.image ? [project.image] : []
  return (
    <article className="border-t border-ash" style={{ padding: "32px 0" }}>
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <div className="w-full lg:w-[42%] flex-shrink-0">
          {images.length ? <ProjectPreview images={images} title={project.title} /> : <div className="w-full flex items-center justify-center text-stone" style={{ aspectRatio: "16/10", border: "1px solid var(--color-ash)", borderRadius: "3px", fontSize: "13px" }}>{project.title}</div>}
        </div>
        <div className="w-full lg:w-[58%]">
          <span className="text-stone" style={{ fontSize: "13px" }}>{project.year} · {project.type}</span>
          <h3 className="font-blanco text-charcoal font-normal" style={{ fontSize: "22px", lineHeight: 1.4, marginTop: "4px" }}><Link to={`/software/${project.slug}`} className="text-charcoal no-underline">{project.title}</Link></h3>
          <p className="text-graphite" style={{ fontSize: "16px", lineHeight: 1.6, marginTop: "10px" }}>{project.summary}</p>
          <div className="flex items-center gap-4 text-ink-black" style={{ fontSize: "15px", marginTop: "14px" }}>
            <Link to={`/software/${project.slug}`} className="no-underline text-ink-black">Details <span style={{ fontSize: "75%" }}>&#8599;</span></Link>
            {project.links?.demo && project.links.demo !== "#" && <a href={project.links.demo} target="_blank" rel="noreferrer" className="no-underline text-ink-black">Demo <span style={{ fontSize: "75%" }}>&#8599;</span></a>}
            {project.links?.github && project.links.github !== "#" && <a href={project.links.github} target="_blank" rel="noreferrer" className="no-underline text-ink-black">GitHub <span style={{ fontSize: "75%" }}>&#8599;</span></a>}
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const projects = raw as Project[]
  return (
    <div className="py-20 max-w-[760px] mx-auto">
      <h1 className="font-blanco text-charcoal font-normal" style={{ fontSize: "28px", lineHeight: 1.4, marginBottom: "40px" }}>Software</h1>
      <p className="text-graphite max-w-reading" style={{ fontSize: "18px", lineHeight: 1.5, marginBottom: "64px" }}>Software projects at the intersection of computational social science, public policy, web applications, and artificial intelligence.</p>
      <section className="border-t border-ash" style={{ marginBottom: "64px", paddingTop: "32px" }}>
        <div className="text-stone" style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "8px" }}>Featured software</div>
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          <div className="w-full lg:w-[42%] flex-shrink-0"><a href="/images/parliamentary-corpus-annotation-workflow.png" target="_blank" rel="noreferrer"><img src="/images/parliamentary-corpus-annotation-workflow.png" alt="Workflow for annotating an Australian parliamentary corpus" className="w-full object-cover" style={{ border: "1px solid var(--color-ash)", borderRadius: "3px" }} /></a></div>
          <div className="w-full lg:w-[58%]">
            <span className="text-stone" style={{ fontSize: "14px" }}>2026 · Computational Social Science</span>
            <h2 className="font-blanco text-charcoal font-normal" style={{ fontSize: "22px", lineHeight: 1.4, marginTop: "4px" }}><Link to="/software/politext-annotate" className="text-charcoal no-underline">Political Text Annotator</Link></h2>
            <p className="text-graphite" style={{ fontSize: "16px", lineHeight: 1.5, marginTop: "10px" }}>A self-hosted workspace for corpus-neutral text annotation, AI-assisted coding, independent validation, and reproducible export.</p>
            <div className="flex items-center gap-4 text-ink-black" style={{ fontSize: "15px", marginTop: "14px" }}><Link to="/software/politext-annotate" className="no-underline text-ink-black">Details <span style={{ fontSize: "75%" }}>&#8599;</span></Link><a href="https://github.com/orzbear/politext-annotate" target="_blank" rel="noreferrer" className="no-underline text-ink-black">GitHub <span style={{ fontSize: "75%" }}>&#8599;</span></a></div>
          </div>
        </div>
      </section>
      <div className="text-stone" style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "4px" }}>All software</div>
      {groups.map((group) => {
        const entries = group.slugs.map((slug) => projects.find((project) => project.slug === slug)).filter((project): project is Project => Boolean(project))
        return <Accordion key={group.title} title={group.title}><div style={{ paddingBottom: "28px" }}><p className="text-graphite max-w-reading" style={{ fontSize: "16px", lineHeight: 1.5, marginBottom: "24px" }}>{group.description}</p>{entries.length ? entries.map((project) => <SoftwareItem key={project.slug} project={project} />) : <p className="text-stone" style={{ padding: "18px 0", fontSize: "15px" }}>Forthcoming.</p>}</div></Accordion>
      })}
    </div>
  )
}
