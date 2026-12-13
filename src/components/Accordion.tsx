import { useId, useState, type ReactNode } from "react"

type AccordionProps = {
  title: string
  children: ReactNode
}

export default function Accordion({ title, children }: AccordionProps) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <section className="border-t border-ash" style={{ marginBottom: "20px" }}>
      <button
        type="button"
        className="flex w-full items-center justify-between text-left bg-transparent border-0 cursor-pointer p-0 font-blanco text-charcoal font-normal"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((current) => !current)}
        style={{ fontSize: "22px", lineHeight: 1.4, padding: "20px 0" }}
      >
        <span>{title}</span>
        <span className={`accordion-icon${open ? " is-open" : ""}`} aria-hidden="true">
          <span />
          <span />
        </span>
      </button>
      <div id={panelId} className={`accordion-panel${open ? " is-open" : ""}`} aria-hidden={!open} inert={!open}>
        <div>{children}</div>
      </div>
    </section>
  )
}
