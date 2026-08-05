import Container from '../layout/Container'
import SectionWrapper from '../layout/SectionWrapper'
import ExperienceCard from '../cards/ExperienceCard'
import { experience } from '../../content/experience'

const ExperienceSection = () => {
  return (
    <SectionWrapper id="experience">
      <Container>
        <h2 className="text-section-heading font-semibold">Experience</h2>
        <p className="mt-2 text-body text-text-secondary max-w-3xl">
          Professional and internship experience presented as a vertical timeline.
        </p>

        <div className="mt-6 space-y-6">
          {experience.map((item) => (
            <div key={item.id} className="flex items-start gap-6">
              <div className="flex flex-col items-center">
                <div className="w-3 h-3 rounded-full bg-primary mt-2" aria-hidden="true" />
                <div className="w-px bg-border flex-1 mx-auto" />
              </div>

              <div className="flex-1">
                <ExperienceCard item={item} />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </SectionWrapper>
  )
}

export default ExperienceSection
