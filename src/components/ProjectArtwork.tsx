import type { Project } from '../data/projects'

export default function ProjectArtwork({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <div className={`project-art art-${project.visual} ${compact ? 'is-compact' : ''}`}>
      <div className="art-decoration art-decoration-one" />
      <div className="art-decoration art-decoration-two" />
      <div className="art-card">
        <div className="art-browser-bar">
          <span className="browser-dots"><i /><i /><i /></span>
          <span className="art-browser-title">{project.shortTitle ?? project.title}</span>
          <span className="art-browser-sparkle">✳</span>
        </div>
        <div className="art-card-body">
          <img className="project-art-image" src={project.image} alt={project.imageAlt} loading="lazy" />
        </div>
      </div>
      <span className="art-sticker" aria-hidden="true">Made for people</span>
    </div>
  )
}
