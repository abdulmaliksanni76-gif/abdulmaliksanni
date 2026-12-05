import { Link, useParams } from 'react-router-dom'
import { LuArrowLeft, LuArrowRight, LuArrowUpRight, LuExternalLink } from 'react-icons/lu'
import ProjectArtwork from '../components/ProjectArtwork'
import Reveal from '../components/Reveal'
import { getProject, projects } from '../data/projects'

export default function ProjectPage() {
  const { slug } = useParams()
  const project = getProject(slug)

  if (!project) {
    return (
      <section className="not-found page-width section-space">
        <p className="eyebrow"><span className="eyebrow-dot" /> Project not found</p>
        <h1>This story isn’t <em>here yet.</em></h1>
        <p>Take another look through the project archive.</p>
        <Link className="button button-ink" to="/work">Back to all work <LuArrowUpRight aria-hidden="true" /></Link>
      </section>
    )
  }

  const currentIndex = projects.findIndex((item) => item.slug === project.slug)
  const nextProject = projects[(currentIndex + 1) % projects.length]

  return (
    <>
      <section className="project-detail-head page-width">
        <Link className="back-link" to="/work"><LuArrowLeft aria-hidden="true" /> All projects</Link>
        <div className="project-detail-topline"><span>{project.categoryLabel}</span><span className="project-stage"><i />{project.stage}</span></div>
        <div className="project-detail-title-row">
          <div><p className="eyebrow"><span className="eyebrow-dot" /> Project story · 2026</p><h1>{project.title}</h1></div>
          <p className="project-detail-summary">{project.summary}</p>
        </div>
      </section>

      <section className="project-detail-art page-width">
        <Reveal><ProjectArtwork project={project} /></Reveal>
      </section>

      <section className="project-detail-content page-width section-space">
        <Reveal className="project-detail-intro">
          <p className="eyebrow"><span className="eyebrow-dot" /> The idea</p>
          <h2>Made for the people who <em>use it.</em></h2>
          <p>{project.overview}</p>
        </Reveal>
        <div className="project-detail-columns">
          <Reveal className="detail-column">
            <span className="detail-index">01</span><h3>The need</h3><p>{project.challenge}</p>
          </Reveal>
          <Reveal className="detail-column" delay={80}>
            <span className="detail-index">02</span><h3>How I approached it</h3><p>{project.approach}</p>
          </Reveal>
          <Reveal className="detail-column" delay={160}>
            <span className="detail-index">03</span><h3>What it includes</h3>
            <ul>{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
          </Reveal>
        </div>

        <Reveal className="project-tools-row">
          <div><span className="project-tools-label">Tools used</span><div className="skill-tags">{project.stack.map((tool) => <span key={tool}>{tool}</span>)}</div></div>
          <div className="project-actions">
            {project.liveUrl && <a className="button button-ink" href={project.liveUrl} target="_blank" rel="noreferrer">{project.stage === 'Client project' ? 'Visit website' : 'Open live demo'} <LuExternalLink aria-hidden="true" /></a>}
            {project.codeUrl && <a className="button button-outline" href={project.codeUrl} target="_blank" rel="noreferrer">View project code <LuArrowUpRight aria-hidden="true" /></a>}
            {!project.liveUrl && !project.codeUrl && <a className="text-link" href="mailto:abdulmaliksanni76@gmail.com?subject=Question%20about%20your%20healthcare%20website%20project">Ask me about this project <LuArrowUpRight aria-hidden="true" /></a>}
          </div>
        </Reveal>

        <Reveal className="next-project-row">
          <Link className="next-project-link" to={`/work/${nextProject.slug}`}>
            <span>Next project <LuArrowRight aria-hidden="true" /></span>
            <strong>{nextProject.title}</strong>
            <span className="next-project-mark" aria-hidden="true">{nextProject.mark}</span>
          </Link>
        </Reveal>
      </section>
    </>
  )
}
