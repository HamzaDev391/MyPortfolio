import { useEffect, useMemo, useState } from 'react'
import {
  about,
  contact,
  coursework,
  experience,
  footer,
  personalInfo,
  projects,
  resume,
  skills,
} from '../data'
import AboutSection from './sections/AboutSection'
import './HomeView.css'

const buildEntries = () => [
  {
    id: 'about',
    label: 'about/',
    command: 'cat about.md',
    title: 'About',
    preview: about.introduction,
    details: about.currentFocus.slice(0, 3),
  },
  {
    id: 'projects',
    label: 'projects/',
    command: 'cd projects',
    title: 'Projects',
    preview: `${projects.length} featured projects available.`,
    details: projects.map((project) => project.name),
  },
  {
    id: 'skills',
    label: 'skills/',
    command: 'cat skills.md',
    title: 'Skills',
    preview: `${Object.keys(skills).length} skill categories prepared.`,
    details: ['Programming languages', 'Frontend', 'Mobile', 'Backend'],
  },
  {
    id: 'experience',
    label: 'experience/',
    command: 'cd experience',
    title: 'Experience',
    preview: `${experience.internship.role} at ${experience.internship.company}.`,
    details: experience.internship.responsibilities.slice(0, 3),
  },
  {
    id: 'coursework',
    label: 'coursework/',
    command: 'tree coursework',
    title: 'Coursework',
    preview: `${coursework.university.length} university courses and ${coursework.selfLearning.length} self-learning topics.`,
    details: coursework.currentlyLearning,
  },
  {
    id: 'contact',
    label: 'contact/',
    command: 'cat contact.md',
    title: 'Contact',
    preview: contact.email,
    details: [contact.github, contact.linkedin],
  },
  {
    id: 'readme',
    label: 'README.md',
    command: 'cat README.md',
    title: 'README',
    preview: `${personalInfo.displayName} • ${personalInfo.professionalTagline}`,
    details: [footer.appName, footer.builtWith],
  },
  {
    id: 'resume',
    label: 'resume.pdf',
    command: 'open resume.pdf',
    title: 'Resume',
    preview: 'Standard and ATS resume files are ready to open.',
    details: [resume.standard, resume.ats],
  },
]

function HomeView({ prompt = 'hamzoo@portfolio:~$' }) {
  const entries = useMemo(() => buildEntries(), [])
  const [activeEntry, setActiveEntry] = useState(null)
  const [commandText, setCommandText] = useState('tree')
  const [isExecuting, setIsExecuting] = useState(false)

  useEffect(() => {
    if (!isExecuting) {
      return undefined
    }

    const timer = window.setTimeout(() => setIsExecuting(false), 700)
    return () => window.clearTimeout(timer)
  }, [isExecuting])

  const handleSelect = (entry) => {
    setActiveEntry(entry)
    setCommandText(entry.command)
    setIsExecuting(true)
  }

  return (
    <div className="home-view">
      <div className="home-view__hero">
        <p className="home-view__name">{personalInfo.displayName}</p>
        <p className="home-view__tagline">{personalInfo.professionalTagline}</p>
      </div>

      <nav className="home-view__tree" aria-label="Root filesystem navigation">
        <p className="home-view__root">~</p>
        <div className="home-view__entries">
          {entries.map((entry) => (
            <button
              key={entry.id}
              type="button"
              className="home-view__entry"
              onClick={() => handleSelect(entry)}
              aria-current={activeEntry?.id === entry.id ? 'page' : undefined}
              aria-label={`Open ${entry.title}`}
            >
              <span className="home-view__entry-label">{entry.label}</span>
            </button>
          ))}
        </div>
      </nav>

      <section className="home-view__command-panel" aria-live="polite" aria-labelledby="command-output-title">
        <div className="home-view__command-line">
          <span className="home-view__prompt">{prompt}</span>
          <span className="home-view__command">{commandText}</span>
        </div>

        {isExecuting ? (
          <div className="home-view__status">
            <span className="home-view__status-dot" aria-hidden="true" />
            Executing command...
          </div>
        ) : activeEntry ? (
          <article className="home-view__content" id="command-output-title">
            {activeEntry.id === 'about' ? (
              <AboutSection />
            ) : (
              <>
                <h2>{activeEntry.title}</h2>
                <p>{activeEntry.preview}</p>
                <ul>
                  {activeEntry.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </>
            )}
          </article>
        ) : (
          <p className="home-view__hint">Click a directory or file to open its section.</p>
        )}
      </section>
    </div>
  )
}

export default HomeView
