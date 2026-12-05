import { Link } from 'react-router-dom'
import { LuArrowUpRight } from 'react-icons/lu'
import PageIntro from '../components/PageIntro'
import Reveal from '../components/Reveal'
import { skillGroups } from '../data/skills'

const strengths = [
  ['Clear communication', 'I like making the goal and next step easy to understand.'],
  ['Care for the details', 'I pay attention to the small moments that make a site feel easy to use.'],
  ['Curiosity', 'Every project is a chance to learn, ask better questions, and improve.'],
]

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="A little about me" title={<>I like turning “what if?” into <em>something useful.</em></>} note="Full-stack software developer · Nigeria">
        <p>I’m Abdulmalik Sanni, a software developer who enjoys making websites and apps that help people get things done.</p>
      </PageIntro>

      <section className="about-story page-width section-space">
        <Reveal className="about-story-aside">
          <div className="about-quote-mark">“</div>
          <blockquote>Good technology should feel helpful before it feels complicated.</blockquote>
          <span>How I like to build</span>
        </Reveal>
        <Reveal className="about-story-copy" delay={100}>
          <p className="eyebrow"><span className="eyebrow-dot" /> My approach</p>
          <h2>I’m interested in the moment an idea becomes <em>real.</em></h2>
          <p>I got into development because I liked the idea that a problem someone describes in a sentence could become something they could open and use. That still guides the work I choose today.</p>
          <p>I’ve built messaging experiences, a library system, school tools, and websites for businesses. Some are live, some are still growing, and all of them have helped me become a more thoughtful developer.</p>
          <p>I’m currently studying Information Technology at the University of Ilorin and continue to build on what I learned through the GOMYCODE Software Development Bootcamp with AI Skills.</p>
          <Link className="text-link" to="/resume">See my background <LuArrowUpRight aria-hidden="true" /></Link>
        </Reveal>
      </section>

      <section className="values-section">
        <div className="page-width values-inner">
          <Reveal className="values-heading">
            <p className="eyebrow"><span className="eyebrow-dot" /> What it feels like to work with me</p>
            <h2>Thoughtful from the <em>first question.</em></h2>
            <p>I care about making a good experience for the person on the other side of the screen, and a clear process for the people building it.</p>
          </Reveal>
          <div className="strength-list">
            {strengths.map(([title, copy], index) => (
              <Reveal key={title} delay={index * 70}>
                <article className="strength-item">
                  <span className="strength-number">0{index + 1}</span>
                  <div><h3>{title}</h3><p>{copy}</p></div>
                  <span className="strength-spark" aria-hidden="true">✳</span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="about-skills page-width section-space">
        <Reveal>
          <p className="eyebrow"><span className="eyebrow-dot" /> Things I work with</p>
          <h2>From how it looks to <em>how it works.</em></h2>
          <p className="section-description">I enjoy working across the whole experience: what people see, what happens behind the scenes, and how all the pieces fit together.</p>
        </Reveal>
        <div className="skill-groups">
          {skillGroups.map((group, index) => (
            <Reveal className="skill-group" key={group.title} delay={(index % 3) * 70}>
              <span className="skill-group-number">0{index + 1}</span><h3>{group.title}</h3>
              <p>{group.description}</p>
              <div className="skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="about-cta page-width">
        <Reveal className="about-cta-inner">
          <div><p className="eyebrow"><span className="eyebrow-dot" /> Ready when you are</p><h2>Have something worth <em>building?</em></h2></div>
          <Link className="button button-ink" to="/contact">Let’s talk about it <LuArrowUpRight aria-hidden="true" /></Link>
        </Reveal>
      </section>
    </>
  )
}
