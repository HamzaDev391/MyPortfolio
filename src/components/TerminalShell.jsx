import { useEffect, useState } from 'react'
import HomeView from './HomeView'
import './TerminalShell.css'

const BOOT_STORAGE_KEY = 'ubuntu-portfolio-boot-complete'
const BOOT_MESSAGES = [
  'Initializing Ubuntu Portfolio OS',
  'Loading shell environment',
  'Preparing filesystem and content',
  'Ready',
]

function TerminalShell({
  title = 'hamzoo@portfolio',
  prompt = 'hamzoo@portfolio:~$',
  children,
}) {
  const [showBoot, setShowBoot] = useState(() => {
    if (typeof window === 'undefined') {
      return false
    }

    return window.localStorage.getItem(BOOT_STORAGE_KEY) !== 'true'
  })
  const [bootStep, setBootStep] = useState(0)
  const [reducedMotion] = useState(() => {
    if (typeof window === 'undefined') {
      return false
    }

    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (!showBoot) {
      return undefined
    }

    const bootDelay = reducedMotion ? 250 : 900
    const finishDelay = reducedMotion ? 1000 : 3600

    const timers = BOOT_MESSAGES.map((_, index) =>
      window.setTimeout(() => {
        setBootStep(index)
      }, index * bootDelay),
    )

    const finishTimer = window.setTimeout(() => {
      window.localStorage.setItem(BOOT_STORAGE_KEY, 'true')
      setShowBoot(false)
    }, finishDelay)

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer))
      window.clearTimeout(finishTimer)
    }
  }, [showBoot])

  const handleSkip = () => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(BOOT_STORAGE_KEY, 'true')
    }
    setShowBoot(false)
  }

  return (
    <main className="terminal-shell-page">
      <a href="#terminal-content" className="sr-only sr-only-focusable">
        Skip to terminal content
      </a>
      <section className="terminal-shell" id="terminal-content" aria-label="Ubuntu terminal window">
        <header className="terminal-shell__bar">
          <div className="terminal-shell__controls" aria-hidden="true">
            <span className="terminal-shell__control terminal-shell__control--close" />
            <span className="terminal-shell__control terminal-shell__control--minimize" />
            <span className="terminal-shell__control terminal-shell__control--maximize" />
          </div>
          <div className="terminal-shell__title">{title}</div>
          <div className="terminal-shell__spacer" />
        </header>

        <div className="terminal-shell__body">
          <div className="terminal-shell__prompt-line">
            <span className="terminal-shell__prompt">{prompt}</span>
            <span className="terminal-shell__cursor" aria-hidden="true" />
          </div>

          <p className="sr-only">Use Tab to move through the filesystem entries and Enter or Space to open a section.</p>

          {showBoot ? (
            <div className="terminal-shell__boot" role="status" aria-live="polite">
              <p className="terminal-shell__boot-title">Ubuntu Portfolio OS</p>
              {BOOT_MESSAGES.slice(0, bootStep + 1).map((message) => (
                <p key={message} className="terminal-shell__boot-message">
                  {message}
                </p>
              ))}
              {bootStep < BOOT_MESSAGES.length - 1 ? (
                <p className="terminal-shell__boot-message terminal-shell__boot-message--muted">
                  Loading...
                </p>
              ) : (
                <p className="terminal-shell__boot-message terminal-shell__boot-message--ready">
                  {prompt}
                </p>
              )}
              <button type="button" className="terminal-shell__skip" onClick={handleSkip}>
                Skip boot
              </button>
            </div>
          ) : (
            <HomeView />
          )}
        </div>
      </section>
    </main>
  )
}

export default TerminalShell
