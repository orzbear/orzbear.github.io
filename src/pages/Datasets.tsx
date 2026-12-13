import { Link } from "react-router-dom"

export default function Datasets() {
  return (
    <div className="py-20 max-w-[760px] mx-auto">
      <h1 className="font-blanco text-charcoal font-normal" style={{ fontSize: "28px", lineHeight: 1.4, marginBottom: "40px" }}>
        Datasets
      </h1>
      <p className="text-graphite max-w-reading" style={{ fontSize: "18px", lineHeight: 1.5, marginBottom: "48px" }}>
        Public-facing data resources from my research in political communication and computational social science.
      </p>
      <section className="border-t border-ash" style={{ paddingTop: "32px" }}>
        <div className="text-stone" style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "8px" }}>
          Forthcoming dataset
        </div>
        <h2 className="font-blanco text-charcoal font-normal" style={{ fontSize: "22px", lineHeight: 1.4, marginBottom: "8px" }}>
          Australian Parliamentary Speech &amp; Partisan Hostility Dataset
        </h2>
        <p className="text-stone" style={{ fontSize: "14px", marginBottom: "20px" }}>Australian House of Representatives · 2010–2025 · 160,577 reconstructed speaking turns</p>
        <p className="text-graphite" style={{ fontSize: "16px", lineHeight: 1.6, marginBottom: "24px" }}>
          A forthcoming public research dataset documenting parliamentary speech, policy-domain labels, and opponent-directed hostility labels with provenance. It is designed to support transparent reuse in research on political communication and parliamentary debate.
        </p>
        <dl className="grid gap-4 text-graphite" style={{ fontSize: "15px", lineHeight: 1.5, marginBottom: "24px" }}>
          <div><dt className="text-stone">Corpus</dt><dd>Australian House of Representatives Hansard, reconstructed as speaker turns.</dd></div>
          <div><dt className="text-stone">Planned release</dt><dd>Documentation, codebook, data dictionary, provenance notes, and reuse guidance will accompany the public release.</dd></div>
          <div><dt className="text-stone">Status</dt><dd>Forthcoming. Release and access details will be added when the dataset is ready for publication.</dd></div>
        </dl>
        <div className="flex items-center gap-4 text-ink-black" style={{ fontSize: "15px" }}>
          <Link to="/research" className="no-underline text-ink-black">Related research <span style={{ fontSize: "75%" }}>&#8599;</span></Link>
          <Link to="/software/politext-annotate" className="no-underline text-ink-black">Annotation software <span style={{ fontSize: "75%" }}>&#8599;</span></Link>
        </div>
      </section>
    </div>
  )
}
