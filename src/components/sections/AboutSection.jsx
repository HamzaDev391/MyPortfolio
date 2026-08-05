import Container from '../layout/Container'
import SectionWrapper from '../layout/SectionWrapper'
import { personal } from '../../content/personal'

const AboutSection = () => {
  return (
    <SectionWrapper id="about" className="bg-surface dark:bg-darkSurface">
      <Container className="flex flex-col md:flex-row items-start gap-8">
        <div className="flex-1">
          <h2 className="text-section-heading font-semibold">About</h2>
          <p className="mt-4 text-body text-text-secondary max-w-3xl">
            {personal.name} is a Computer Science undergraduate focused on building
            thoughtful, maintainable software. Their work emphasizes clean
            architecture, pragmatic tooling, and a developer-first approach to
            building user experiences.
          </p>

          <div className="mt-6 space-y-4">
            <p className="text-body text-text-secondary max-w-3xl">
              Current focus: Flutter application development, software
              architecture, and integrating intelligent systems where they add
              real value.
            </p>

            <p className="text-body text-text-secondary max-w-3xl">
              Engineering mindset: prioritize readability, accessibility, and
              performance. Prefer small, testable components and clear
              interfaces.
            </p>

            <p className="text-body text-text-secondary max-w-3xl">
              Goals: grow as a software engineer through practical projects,
              open-source collaboration, and continuous learning.
            </p>
          </div>
        </div>

        <aside className="w-full md:w-80">
          <div className="p-4 rounded-xl bg-surface-secondary dark:bg-darkSurface2 shadow-inner">
            <h3 className="text-subheading font-medium">Quick facts</h3>
            <ul className="mt-3 text-body text-text-secondary space-y-2">
              <li><strong>Location:</strong> Lahore, Pakistan</li>
              <li><strong>Focus:</strong> Flutter, Mobile, AI</li>
              <li><strong>Open to:</strong> Internships & freelance</li>
            </ul>
          </div>
        </aside>
      </Container>
    </SectionWrapper>
  )
}

export default AboutSection
