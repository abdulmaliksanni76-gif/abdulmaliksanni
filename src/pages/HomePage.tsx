import { Link } from 'react-router-dom'
import { LuArrowDownRight, LuArrowRight, LuArrowUpRight, LuSparkles } from 'react-icons/lu'
import { featuredProjects, projects } from '../data/projects'
import ProjectCard from '../components/ProjectCard'
import Reveal from '../components/Reveal'
import { skillGroups } from '../data/skills'

export default function HomePage() {
  return (
    <>
      <section className="hero-section page-width">
        <Reveal className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> Independent developer · Nigeria</p>
          <h1>Websites and apps that make real things a little <em>easier.</em></h1>
          <p className="hero-lead">I’m Abdulmalik Sanni. I build thoughtful, easy-to-use digital experiences for people, schools, and businesses.</p>
          <div className="hero-actions">
            <Link className="button button-ink" to="/work">Explore my work <LuArrowUpRight aria-hidden="true" /></Link>
            <Link className="button button-outline" to="/contact">Let’s talk <LuArrowRight aria-hidden="true" /></Link>
          </div>
          <div className="hero-caption">
            <span className="availability-dot" /> Open to freelance projects and junior developer roles
          </div>
        </Reveal>

        <Reveal className="hero-visual-wrap" delay={130}>
          <div className="hero-visual" aria-label="A playful profile card for Abdulmalik Sanni">
            <span className="hero-orbit hero-orbit-one" />
            <span className="hero-orbit hero-orbit-two" />
            <span className="hero-spark hero-spark-one" aria-hidden="true">✳</span>
            <span className="hero-spark hero-spark-two" aria-hidden="true">✦</span>
            <div className="hero-name-sticker">A bit curious<br />by nature</div>
            <div className="hero-monogram-card">
              <div className="monogram-frame"><span>AS</span><i /></div>
              <div className="monogram-card-copy">
                <span>Abdulmalik Sanni</span>
                <strong>Ideas into<br /><em>something real.</em></strong>
              </div>
              <div className="monogram-bottom"><span>Building with purpose</span><span>✳</span></div>
            </div>
            <div className="hero-note"><LuSparkles aria-hidden="true" /><span>Built with care,<br />one detail at a time.</span></div>
          </div>
        </Reveal>
      </section>

      <section className="intro-ribbon page-width" aria-label="Portfolio overview">
        <span>Small ideas</span><i aria-hidden="true">✳</i>
        <span>Useful websites</span><i aria-hidden="true">✳</i>
        <span>Real-world apps</span><i aria-hidden="true">✳</i>
        <span>Made with people in mind</span>
      </section>

      <section className="section-space page-width">
        <Reveal className="section-heading-row">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" /> A few things I’ve made</p>
            <h2>Work with a <em>purpose.</em></h2>
            <p className="section-description">From a school portal to a chat app, every project starts with a real need and a simple question: how can this be easier?</p>
          </div>
          <Link className="text-link section-heading-link" to="/work">See all {projects.length} projects <LuArrowUpRight aria-hidden="true" /></Link>
        </Reveal>
        <div className="project-grid featured-grid">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 2) * 90}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="home-skills page-width section-space">
        <Reveal className="home-skills-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" /> What I work with</p>
            <h2>Different tools for <em>different ideas.</em></h2>
            <p className="section-description">From websites to mobile apps, I choose the tools that fit the job and help people use the end result with ease.</p>
          </div>
          <Link className="text-link" to="/about">A little more about my work <LuArrowUpRight aria-hidden="true" /></Link>
        </Reveal>
        <div className="home-skill-groups">
          {skillGroups.map((group, index) => (
            <Reveal className="skill-group" key={group.title} delay={(index % 2) * 70}>
              <span className="skill-group-number">0{index + 1}</span>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <div className="skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="difference-section">
        <div className="difference-inner page-width">
          <Reveal className="difference-title">
            <p className="eyebrow"><span className="eyebrow-dot" /> What I bring to a project</p>
            <h2>Good work starts with <em>listening.</em></h2>
            <p>I take time to understand who a project is for and what would make it genuinely useful. Then I shape the details into something clear, friendly, and ready to grow.</p>
            <Link className="text-link" to="/about">A little more about me <LuArrowUpRight aria-hidden="true" /></Link>
          </Reveal>
          <div className="approach-list">
            {[
              ['01', 'Understand the need', 'We start with what you want people to be able to do.'],
              ['02', 'Make it feel clear', 'I plan a simple experience people can find their way around.'],
              ['03', 'Build and refine', 'I turn the plan into a working website or app, then polish the details.'],
            ].map(([number, title, copy], index) => (
              <Reveal key={number} delay={index * 70}>
                <article className="approach-item">
                  <span className="approach-number">{number}</span>
                  <div><h3>{title}</h3><p>{copy}</p></div>
                  <span className="approach-arrow" aria-hidden="true">↗</span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="home-about section-space page-width">
        <Reveal className="home-about-art">
          <div className="about-blob about-blob-one" />
          <div className="about-blob about-blob-two" />
          <div className="about-note-card"><span>Currently learning</span><strong>Better ways to<br />build for people.</strong><i>✳</i></div>
          <span className="about-handwritten">always learning</span>
        </Reveal>
        <Reveal className="home-about-copy" delay={100}>
          <p className="eyebrow"><span className="eyebrow-dot" /> A little about me</p>
          <h2>I learn by making things that <em>work.</em></h2>
          <p>I’m a full-stack software developer from Nigeria and an Information Technology student at the University of Ilorin. I enjoy turning a problem someone describes into something they can open, try, and use.</p>
          <p>My work has included messaging, library tools, school systems, and websites for businesses. I’m always learning and looking for the next useful thing to build.</p>
          <Link className="text-link" to="/about">Get to know me <LuArrowUpRight aria-hidden="true" /></Link>
        </Reveal>
      </section>

      <section className="credential-strip page-width">
        <Reveal className="credential-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> Learning & credentials</p>
          <h2>Building the next thing starts with <em>learning.</em></h2>
          <p>I completed GOMYCODE’s Software Development Bootcamp with AI Skills in July 2026, and I’m studying Information Technology at the University of Ilorin.</p>
          <Link className="text-link" to="/resume">View my CV & certificate <LuArrowUpRight aria-hidden="true" /></Link>
        </Reveal>
        <Reveal className="credential-stamp" delay={100}>
          <span className="stamp-ring">GOMYCODE · 2026 · GOMYCODE ·</span>
          <span className="stamp-star" aria-hidden="true">✳</span>
          <strong>Curiosity<br />in practice</strong>
          <span className="stamp-caption">Software development<br />with AI skills</span>
        </Reveal>
      </section>

      <section className="closing-cta page-width">
        <Reveal className="closing-cta-inner">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" /> Have an idea to work on?</p>
            <h2>Let’s make something <em>that helps.</em></h2>
            <p>Tell me what you’re trying to do. We can figure out a good first step together.</p>
          </div>
          <Link className="button button-light" to="/contact">Start a conversation <LuArrowUpRight aria-hidden="true" /></Link>
          <LuArrowDownRight className="closing-arrow" aria-hidden="true" />
        </Reveal>
      </section>
    </>
  )
}
