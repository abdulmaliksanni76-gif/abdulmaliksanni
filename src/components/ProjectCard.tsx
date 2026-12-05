import { Link } from 'react-router-dom'
import { LuArrowUpRight } from 'react-icons/lu'
import type { Project } from '../data/projects'
import ProjectArtwork from './ProjectArtwork'

export default function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <article className="project-card">
      <Link className="project-card-art-link" to={`/work/${project.slug}`} aria-label={`Explore ${project.title}`}>
        <ProjectArtwork project={project} />
      </Link>
      <div className="project-card-copy">
        <div className="project-card-meta">
          <span>{project.categoryLabel}</span>
          <span className="project-stage"><i />{project.stage}</span>
        </div>
        <div className="project-card-title-row">
          <h3><Link to={`/work/${project.slug}`}>{project.title}</Link></h3>
          <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <p>{project.summary}</p>
        <Link className="text-link project-read-link" to={`/work/${project.slug}`}>Read the story <LuArrowUpRight aria-hidden="true" /></Link>
      </div>
    </article>
  )
}
