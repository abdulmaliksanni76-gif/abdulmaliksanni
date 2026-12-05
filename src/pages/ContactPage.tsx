import { useState, type FormEvent } from 'react'
import { LuArrowUpRight, LuGithub, LuLinkedin, LuMail, LuMapPin, LuSend } from 'react-icons/lu'
import PageIntro from '../components/PageIntro'
import Reveal from '../components/Reveal'

const email = 'abdulmaliksanni76@gmail.com'
const formEndpoint = `https://formsubmit.co/ajax/${email}`

const projectTypes = [
  'Website or web app',
  'Mobile app',
  'School or business portal',
  'Job opportunity',
  'Something else',
]

const budgets = [
  'Under ₦100,000',
  '₦100,000 – ₦300,000',
  '₦300,000 – ₦500,000',
  '₦500,000 or more',
  'Not sure yet',
]

type SubmissionStatus = 'success' | 'error' | null

export default function ContactPage() {
  const [isSending, setIsSending] = useState(false)
  const [status, setStatus] = useState<SubmissionStatus>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)

    if (String(formData.get('_honey') ?? '').trim()) {
      form.reset()
      setStatus('success')
      return
    }

    const details = {
      name: String(formData.get('name') ?? '').trim(),
      email: String(formData.get('email') ?? '').trim(),
      company: String(formData.get('company') ?? '').trim(),
      projectType: String(formData.get('projectType') ?? ''),
      budget: String(formData.get('budget') ?? ''),
      message: String(formData.get('message') ?? '').trim(),
      _subject: `Portfolio enquiry from ${String(formData.get('name') ?? '').trim()}`,
      _template: 'table',
    }

    setIsSending(true)
    setStatus(null)

    try {
      const response = await fetch(formEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(details),
      })
      const result = await response.json()
      if (!response.ok || result.success === false) throw new Error('The message could not be sent.')

      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <>
      <PageIntro eyebrow="Contact" title={<>Tell me what you’d like to <em>make easier.</em></>} note="Open to freelance projects and collaborations">
        <p>Have a website in mind, an app idea, or a role you think could be a good fit? I’d be happy to hear what you’re working on.</p>
      </PageIntro>

      <section className="contact-layout page-width section-space">
        <Reveal className="contact-info">
          <p className="eyebrow"><span className="eyebrow-dot" /> Contact information</p>
          <h2>Let’s start with a <em>conversation.</em></h2>
          <p className="contact-info-intro">Share a little about what you need. You don’t need to have every detail figured out before you get in touch.</p>

          <a className="contact-info-card" href={`mailto:${email}?subject=Let's%20talk%20about%20a%20project`}>
            <span className="contact-info-icon"><LuMail aria-hidden="true" /></span>
            <span><small>Email me</small><strong>{email}</strong><span className="contact-info-action">Send an email <LuArrowUpRight aria-hidden="true" /></span></span>
          </a>

          <div className="contact-location-card">
            <LuMapPin aria-hidden="true" />
            <div><strong>Based in Nigeria</strong><p>Happy to work with people and teams wherever they’re based.</p></div>
          </div>

          <div className="contact-socials">
            <a href="https://github.com/abdulmaliksanni76-gif" target="_blank" rel="noreferrer">
              <span><LuGithub aria-hidden="true" /></span>
              <span><small>See what I’m building</small><strong>GitHub</strong></span>
              <LuArrowUpRight className="social-arrow" aria-hidden="true" />
            </a>
            <a href="https://www.linkedin.com/in/abdulmalik-sanni-070088278" target="_blank" rel="noreferrer">
              <span><LuLinkedin aria-hidden="true" /></span>
              <span><small>Connect professionally</small><strong>LinkedIn</strong></span>
              <LuArrowUpRight className="social-arrow" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <Reveal className="contact-form-card" delay={100}>
          <p className="eyebrow"><span className="eyebrow-dot" /> Project enquiry</p>
          <h2>Tell me about your idea.</h2>
          <p className="contact-form-intro">Fill in a few details and I’ll get back to you by email.</p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <div className="form-field">
                <label htmlFor="contact-name">Full name <span>*</span></label>
                <input id="contact-name" name="name" autoComplete="name" placeholder="Your name" required />
              </div>
              <div className="form-field">
                <label htmlFor="contact-email">Email address <span>*</span></label>
                <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-company">Company or organisation <small>Optional</small></label>
              <input id="contact-company" name="company" autoComplete="organization" placeholder="Your company or organisation" />
            </div>

            <div className="contact-form-row">
              <div className="form-field">
                <label htmlFor="contact-project-type">What can I help with? <span>*</span></label>
                <select id="contact-project-type" name="projectType" required defaultValue="">
                  <option value="" disabled>Select a project type</option>
                  {projectTypes.map((type) => <option key={type} value={type}>{type}</option>)}
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="contact-budget">Estimated budget <small>Optional</small></label>
                <select id="contact-budget" name="budget" defaultValue="">
                  <option value="">Choose a range</option>
                  {budgets.map((budget) => <option key={budget} value={budget}>{budget}</option>)}
                </select>
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Tell me a little more <span>*</span></label>
              <textarea id="contact-message" name="message" rows={6} minLength={10} placeholder="What are you hoping to build or improve?" required />
            </div>

            <div className="contact-honeypot" aria-hidden="true">
              <label htmlFor="contact-website">Leave this field empty</label>
              <input id="contact-website" name="_honey" tabIndex={-1} autoComplete="off" />
            </div>

            <button className="button button-ink contact-submit" type="submit" disabled={isSending}>
              {isSending ? 'Sending your message…' : 'Send my enquiry'}
              <LuSend aria-hidden="true" />
            </button>

            <div className="form-status" aria-live="polite" role="status">
              {status === 'success' && <p className="form-success">Thanks — your enquiry has been submitted. I’ll follow up by email.</p>}
              {status === 'error' && <p className="form-error">I couldn’t send that message just now. Please try again or email me directly at {email}.</p>}
            </div>

            <p className="contact-form-note">The form is delivered through FormSubmit and your details are used to respond to your enquiry.</p>
          </form>
        </Reveal>
      </section>
    </>
  )
}
