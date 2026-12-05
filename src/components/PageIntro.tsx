import type { ReactNode } from 'react'

export default function PageIntro({ eyebrow, title, children, note }: { eyebrow: string; title: ReactNode; children?: ReactNode; note?: string }) {
  return (
    <section className="page-intro page-width">
      <p className="eyebrow"><span className="eyebrow-dot" /> {eyebrow}</p>
      <div className="page-intro-grid">
        <h1>{title}</h1>
        <div className="page-intro-side">
          {children && <div className="page-intro-copy">{children}</div>}
          {note && <span className="page-intro-note">{note}</span>}
        </div>
      </div>
    </section>
  )
}
