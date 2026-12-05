import { useEffect, useState } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { LuArrowUp, LuMoon, LuSun, LuX, LuMenu } from 'react-icons/lu'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import ProjectPage from './pages/ProjectPage'
import ResumePage from './pages/ResumePage'
import WorkPage from './pages/WorkPage'

type Theme = 'light' | 'dark'

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Credentials', to: '/resume' },
  { label: 'Contact', to: '/contact' },
]

function SiteHeader({ theme, onToggleTheme }: { theme: Theme; onToggleTheme: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => setMenuOpen(false), [location.pathname])

  return (
    <header className="site-header">
      <div className="header-inner page-width">
        <Link className="brand" to="/" aria-label="Abdulmalik Sanni home">
          <span className="brand-mark" aria-hidden="true">AS<span /></span>
          <span className="brand-copy">
            <strong>Abdulmalik Sanni</strong>
            <small>Full-stack developer</small>
          </span>
        </Link>

        <nav className={`desktop-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {navigation.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({ isActive }) => isActive ? 'nav-link is-active' : 'nav-link'}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <button className="theme-toggle" type="button" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>
            {theme === 'light' ? <LuMoon aria-hidden="true" /> : <LuSun aria-hidden="true" />}
          </button>
          <Link className="button button-small button-ink header-cta" to="/contact">Let’s talk <span aria-hidden="true">↗</span></Link>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <LuX aria-hidden="true" /> : <LuMenu aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav id="mobile-navigation" className={`mobile-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Mobile navigation" aria-hidden={!menuOpen}>
        {navigation.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.to === '/'} tabIndex={menuOpen ? 0 : -1} className={({ isActive }) => isActive ? 'mobile-nav-link is-active' : 'mobile-nav-link'}>
            {item.label}<span aria-hidden="true">↗</span>
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main page-width">
        <div className="footer-invitation">
          <p className="eyebrow"><span className="eyebrow-dot" /> Have something in mind?</p>
          <h2>Let’s make it <em>useful.</em></h2>
          <Link className="text-link text-link-light" to="/contact">Start a conversation <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="footer-links">
          <div>
            <span className="footer-label">Explore</span>
            <Link to="/work">Selected work</Link>
            <Link to="/about">About Abdulmalik</Link>
            <Link to="/resume">CV & credentials</Link>
          </div>
          <div>
            <span className="footer-label">Elsewhere</span>
            <a href="https://github.com/abdulmaliksanni76-gif" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            <a href="https://www.linkedin.com/in/abdulmalik-sanni-070088278" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            <a href="mailto:abdulmaliksanni76@gmail.com">Email <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom page-width">
        <span>© {new Date().getFullYear()} Abdulmalik Sanni</span>
        <span>Made with care in Nigeria <span className="footer-heart" aria-hidden="true">✳</span></span>
      </div>
    </footer>
  )
}

function ScrollToTopButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 560)
    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => window.removeEventListener('scroll', update)
  }, [])

  if (!visible) return null
  return <button className="scroll-top" type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><LuArrowUp aria-hidden="true" /></button>
}

function SiteRoutes() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  return (
    <div className="route-stage" key={location.pathname}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="/work/:slug" element={<ProjectPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  )
}

function NotFoundPage() {
  return (
    <section className="not-found page-width section-space">
      <p className="eyebrow"><span className="eyebrow-dot" /> Looks like a wrong turn</p>
      <h1>This page is still <em>finding its way.</em></h1>
      <p>That link doesn’t lead anywhere yet. Head back to the work and take another look around.</p>
      <Link className="button button-ink" to="/work">Explore the work <span aria-hidden="true">↗</span></Link>
    </section>
  )
}

function PortfolioSite() {
  const [theme, setTheme] = useState<Theme>(() => {
    const stored = window.localStorage.getItem('abdulmalik-theme')
    return stored === 'dark' ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('abdulmalik-theme', theme)
  }, [theme])

  return (
    <BrowserRouter>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader theme={theme} onToggleTheme={() => setTheme((value) => value === 'light' ? 'dark' : 'light')} />
      <main id="main-content"><SiteRoutes /></main>
      <SiteFooter />
      <ScrollToTopButton />
    </BrowserRouter>
  )
}

export default function App() {
  return <PortfolioSite />
}
