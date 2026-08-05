import Container from '../layout/Container'
import SectionWrapper from '../layout/SectionWrapper'
import { scrollToSection } from '../../utils/scrollToSection'
import { personal } from '../../content/personal'
import profileImg from '../../assets/hero.png'

const HeroSection = () => {
  return (
    <SectionWrapper id="hero" className="min-h-screen flex items-center">
      <Container className="flex flex-col-reverse md:flex-row items-center gap-8">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-hero font-semibold leading-tight">{personal.name}</h1>
          <p className="mt-3 text-subheading text-text-secondary">{personal.title}</p>
          <p className="mt-6 text-body text-text-secondary max-w-2xl">
            {personal.tagline}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 items-center justify-center md:justify-start">
            <button
              onClick={() => scrollToSection('projects')}
              className="inline-flex items-center justify-center px-5 py-3 rounded-md bg-primary text-white shadow-soft hover:opacity-95 focus:outline-none"
            >
              View Projects
            </button>

            <a
              href={personal.resume}
              download
              className="inline-flex items-center justify-center px-5 py-3 rounded-md border bg-transparent text-text"
            >
              Download Resume
            </a>
          </div>

          <div className="mt-6 flex gap-4 justify-center md:justify-start" aria-label="Social links">
            {personal.github && (
              <a href={personal.github} className="text-text-secondary hover:text-primary" aria-label="GitHub">
                GitHub
              </a>
            )}
            {personal.linkedin && (
              <a href={personal.linkedin} className="text-text-secondary hover:text-primary" aria-label="LinkedIn">
                LinkedIn
              </a>
            )}
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <img
            src={profileImg}
            alt={`${personal.name} profile`}
            className="w-44 h-44 rounded-full object-cover shadow-soft"
          />
        </div>
      </Container>
    </SectionWrapper>
  )
}

export default HeroSection
