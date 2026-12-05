import { Link } from 'react-router-dom'
import { LuArrowDownToLine, LuArrowUpRight, LuExternalLink } from 'react-icons/lu'
import PageIntro from '../components/PageIntro'
import Reveal from '../components/Reveal'
import { skillGroups } from '../data/skills'

const cvPath = '/documents/abdulmalik-sanni-cv.pdf'
const certificatePath = '/documents/gomycode-software-development-bootcamp-certificate.pdf'

export default function ResumePage() {
  return (
    <>
      <PageIntro eyebrow="CV & credentials" title={<>A practical path, still <em>growing.</em></>} note="Updated with my latest training">
        <p>A short overview of what I’ve been learning and building. You can also download the full CV or view my GOMYCODE certificate.</p>
      </PageIntro>

      <section className="resume-top page-width section-space">
        <Reveal className="resume-summary-card">
          <span className="resume-card-label">A quick introduction</span>
          <h2>Abdulmalik Sanni</h2>
          <p className="resume-role">Full-stack software developer</p>
          <p>I build responsive websites and web apps that help people and organisations share information, manage everyday work, and connect with their users.</p>
          <div className="resume-actions">
            <a className="button button-ink" href={cvPath} download><LuArrowDownToLine aria-hidden="true" /> Download my CV</a>
            <a className="button button-outline" href={cvPath} target="_blank" rel="noreferrer">View CV <LuExternalLink aria-hidden="true" /></a>
          </div>
        </Reveal>
        <Reveal className="resume-detail-card" delay={100}>
          <span className="resume-card-label">What I do</span>
          <ul className="resume-bullet-list">
            <li><i>01</i><span>Build useful websites and web applications</span></li>
            <li><i>02</i><span>Connect interfaces to databases and services</span></li>
            <li><i>03</i><span>Make layouts work across phones and computers</span></li>
            <li><i>04</i><span>Improve a product as its needs grow</span></li>
          </ul>
        </Reveal>
      </section>

      <section className="experience-section page-width">
        <Reveal className="resume-section-heading">
          <p className="eyebrow"><span className="eyebrow-dot" /> Experience</p>
          <h2>Learning by <em>building.</em></h2>
        </Reveal>
        <Reveal className="experience-entry" delay={80}>
          <div className="experience-date">Project-based</div>
          <div className="experience-content">
            <span className="experience-kicker">Independent work</span>
            <h3>Independent Software Developer</h3>
            <p>I take projects from an idea or design to a working website or application, including responsive interfaces, account features, APIs, databases, and deployment.</p>
            <ul><li>Built a school website and management portal with separate spaces for students, teachers, and administrators.</li><li>Created messaging, library, restaurant, and business website projects.</li><li>Worked on client websites for education, healthcare, and real estate.</li></ul>
          </div>
        </Reveal>
      </section>

      <section className="education-section">
        <div className="page-width education-inner">
          <Reveal className="resume-section-heading">
            <p className="eyebrow"><span className="eyebrow-dot" /> Education & training</p>
            <h2>Learning for the <em>long run.</em></h2>
          </Reveal>
          <div className="education-list">
            <Reveal className="education-item">
              <span className="education-year">In progress</span>
              <div><h3>University of Ilorin</h3><p>Bachelor of Science in Information Technology</p><span className="education-note">Undergraduate study</span></div>
              <span className="education-symbol" aria-hidden="true">01</span>
            </Reveal>
            <Reveal className="education-item" delay={75}>
              <span className="education-year">11 July 2026</span>
              <div><h3>GOMYCODE</h3><p>Software Development Bootcamp with AI Skills</p><span className="education-note">Certificate of completion · Yaba Campus, Lagos</span></div>
              <span className="education-symbol" aria-hidden="true">02</span>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="certificate-section page-width section-space">
        <Reveal className="certificate-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> A recent milestone</p>
          <h2>Software Development Bootcamp <em>with AI Skills.</em></h2>
          <p>I completed the GOMYCODE programme on 11 July 2026. The course covered software development and practical AI skills.</p>
          <a className="button button-ink" href={certificatePath} download><LuArrowDownToLine aria-hidden="true" /> Download certificate</a>
          <a className="text-link certificate-view-link" href={certificatePath} target="_blank" rel="noreferrer">Open certificate <LuExternalLink aria-hidden="true" /></a>
        </Reveal>
        <Reveal className="certificate-preview" delay={100}>
          <a href={certificatePath} target="_blank" rel="noreferrer" aria-label="Open the GOMYCODE certificate PDF">
            <img src="/images/gomycode-certificate-preview.jpg" alt="GOMYCODE certificate of completion for the Software Development Bootcamp with AI Skills, presented to Sanni Abdulmalik on 11 July 2026" />
            <span className="certificate-overlay">View full certificate <LuArrowUpRight aria-hidden="true" /></span>
          </a>
        </Reveal>
      </section>

      <section className="resume-tools-section page-width">
        <Reveal className="resume-tools-heading">
          <p className="eyebrow"><span className="eyebrow-dot" /> The tools I reach for</p>
          <h2>Different tools for <em>different jobs.</em></h2>
        </Reveal>
        <div className="resume-tool-groups">
          {skillGroups.map((group, index) => (
            <Reveal className="resume-tool-group" key={group.title} delay={(index % 3) * 70}>
              <span>0{index + 1}</span><h3>{group.title}</h3><p>{group.skills.join(' · ')}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="resume-bottom page-width">
        <Reveal className="resume-bottom-inner">
          <div><p className="eyebrow"><span className="eyebrow-dot" /> Want the full picture?</p><h2>Let’s talk about what <em>comes next.</em></h2></div>
          <Link className="button button-outline" to="/contact">Get in touch <LuArrowUpRight aria-hidden="true" /></Link>
        </Reveal>
      </section>
    </>
  )
}
