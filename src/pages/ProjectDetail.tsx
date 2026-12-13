import { useMemo } from "react"
import { useParams, Link } from "react-router-dom"
import data from "../data/projects.json"
import type { Project } from "../types/project";

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = useMemo(() => (data as Project[]).find(p => p.slug === slug), [slug])

  if (!project) {
    return (
      <div>
        <p className="text-gray-600">Project not found.</p>
        <Link to="/software" className="text-gray-700 hover:underline">← Back to software</Link>
      </div>
    )
  }

  return (
    <article className="space-y-6">
      <Link to="/software" className="text-gray-600 hover:underline">← Back to software</Link>
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">{project.title}</h1>
        <p className="text-gray-700">{project.summary}</p>
        <div className="text-sm text-gray-500">{project.year} · {project.type}</div>
      </header>

      {project.image && (
        <div className="rounded-2xl overflow-hidden border">
          <img src={project.image} alt={project.title} className="w-full object-cover" />
        </div>
      )}

      {project.slug === "politext-annotate" ? (
        <section className="prose max-w-none">
          <h2>Research workflow</h2>
          <p>
            Political Text Annotator is designed for corpus-neutral social-science text research. Researchers can import prepared speeches, posts, interviews, news, manifestos, or other text; map text and metadata fields; and create immutable dataset versions for analysis.
          </p>
          <p>
            A study can define a versioned codebook, create development and held-out selections, connect OpenAI or Gemini for AI-assisted drafting, and review model predictions alongside independent human annotations.
          </p>
          <h2>Reproducibility and evaluation</h2>
          <p>
            The workflow keeps study versions, prompts, selections, annotation revisions, AI attempts, validation status, and provenance connected. Evaluation supports categorical, ordinal, Boolean, multilabel, and evidence-based metrics, while exports include configuration, evaluations, provenance, and checksums.
          </p>
          <h2>Repository</h2>
          <p>
            The application is self-hosted and currently developed as a public Python project with Docker and PostgreSQL support.
          </p>
        </section>
      ) : (
        <section className="prose max-w-none">
          <h2>Problem</h2>
          <p>Briefly describe the user/business problem this project solves.</p>
          <h2>Approach</h2>
          <p>Outline architecture, stack, and any interesting trade-offs.</p>
          <h2>Impact</h2>
          <ul>
            <li>Metric or outcome #1</li>
            <li>Metric or outcome #2</li>
          </ul>
        </section>
      )}

      <footer className="flex gap-4 text-sm">
        {project.links?.demo && <a href={project.links.demo} target="_blank" className="hover:underline text-gray-700">Live Demo</a>}
        {project.links?.github && <a href={project.links.github} target="_blank" className="hover:underline text-gray-700">GitHub</a>}
      </footer>
    </article>
  )
}
