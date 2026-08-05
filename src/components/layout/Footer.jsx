import { useEffect, useState } from 'react'
import Container from './Container'
import { personal } from '../../content/personal'
import { GitCommit, User, Mail } from 'lucide-react'

const NAV_LINKS = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'beyond-code', label: 'Beyond Code', href: '#beyond-code' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

const Footer = () => {
  const [active, setActive] = useState('')

  useEffect(() => {
    const update = () => {
      setActive(window.location.hash.replace('#', '') || 'hero')
    }

    update()
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  const year = new Date().getFullYear()

  return (
    <footer className="border-t pt-8 pb-12 bg-transparent">
      <Container>
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div className="flex-1">
            <div className="text-sm font-semibold">{personal.name}</div>
            <div className="mt-1 text-sm text-text-secondary">{personal.title}</div>
            <div className="mt-4 text-xs text-text-secondary">© {year} {personal.name}</div>
          </div>

          <nav className="flex-1">
            <h4 className="text-sm font-medium">Quick links</h4>
            <ul className="mt-3 flex flex-wrap gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className={`text-sm ${
                      active === link.id ? 'text-primary font-medium' : 'text-text-secondary'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex-1">
            <h4 className="text-sm font-medium">Connect</h4>
            <div className="mt-3 flex items-center gap-3">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-text"
              >
                <GitCommit className="w-5 h-5" aria-hidden />
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-text"
              >
                <User className="w-5 h-5" aria-hidden />
              </a>

              <a
                href={`mailto:${personal.email}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Email"
                className="text-text"
              >
                <Mail className="w-5 h-5" aria-hidden />
              </a>
            </div>

            <p className="mt-6 text-xs text-text-secondary max-w-sm">
              Designed and built with React, Tailwind CSS, and attention to detail.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
