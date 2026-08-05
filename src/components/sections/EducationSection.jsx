import Container from '../layout/Container'
import SectionWrapper from '../layout/SectionWrapper'
import EducationCard from '../cards/EducationCard'
import { education } from '../../content/education'

const EducationSection = () => {
  return (
    <SectionWrapper id="education">
      <Container>
        <h2 className="text-section-heading font-semibold">Education</h2>
        <p className="mt-2 text-body text-text-secondary max-w-3xl">
          Academic background and relevant coursework grouped by topic for quick scanning.
        </p>

        <div className="mt-6 space-y-6">
          {education.map((item) => (
            <EducationCard key={item.id} item={item} />
          ))}
        </div>
      </Container>
    </SectionWrapper>
  )
}

export default EducationSection
