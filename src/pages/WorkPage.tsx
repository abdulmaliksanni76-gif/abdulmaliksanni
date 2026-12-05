import { useMemo, useState } from 'react'
import { LuArrowUpRight } from 'react-icons/lu'
import PageIntro from '../components/PageIntro'
import ProjectCard from '../components/ProjectCard'
import Reveal from '../components/Reveal'
import { projects, type ProjectCategory } from '../data/projects'

type Filter = 'all' | ProjectCategory

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Everything' },
  { value: 'client', label: 'Client work' },
  { value: 'app', label: 'Apps & tools' },
  { value: 'website', label: 'Websites & ideas' },
]

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState<Filter>('all')
  const visibleProjects = useMemo(() => projects.filter((project) => activeFilter === 'all' || project.category === activeFilter), [activeFilter])

  return (
    <>
      <PageIntro eyebrow="The work" title={<>From first drafts to <em>the real thing.</em></>} note={`${projects.length} projects · 2026`}>
        <p>A growing collection of websites and apps, from small experiments to projects made for real people and organisations. Each one taught me something new.</p>
      </PageIntro>

      <section className="work-archive page-width section-space">
        <div className="work-toolbar">
          <div className="filter-list" role="group" aria-label="Filter projects">
            {filters.map((filter) => (
              <button key={filter.value} className={`filter-button ${activeFilter === filter.value ? 'is-selected' : ''}`} type="button" aria-pressed={activeFilter === filter.value} onClick={() => setActiveFilter(filter.value)}>
                {filter.label}
                {activeFilter === filter.value && <span className="filter-count">{visibleProjects.length}</span>}
              </button>
            ))}
          </div>
          <p className="work-count">Showing <strong>{visibleProjects.length}</strong> of {projects.length}</p>
        </div>

        <div className="project-grid archive-grid" aria-live="polite">
          {visibleProjects.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 3) * 55}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>

        <Reveal className="archive-note">
          <div className="archive-note-mark">✳</div>
          <div><strong>Still making room for what’s next.</strong><p>Some projects here are live, some are ideas in progress, and some are practice. I label each one so you know what you’re looking at.</p></div>
          <a className="text-link" href="mailto:abdulmaliksanni76@gmail.com?subject=I%20have%20a%20project%20idea">Have an idea? <LuArrowUpRight aria-hidden="true" /></a>
        </Reveal>
      </section>
    </>
  )
}
