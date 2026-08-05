import Container from '../layout/Container'
import SectionWrapper from '../layout/SectionWrapper'
import SkillCard from '../../components/cards/SkillCard'
import { skills } from '../../content/skills'

const SkillsSection = () => {
  return (
    <SectionWrapper id="skills">
      <Container className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <h2 className="text-section-heading font-semibold">Skills</h2>
          <p className="mt-2 text-body text-text-secondary max-w-3xl">
            Organized technical skills grouped by category to help recruiters scan quickly.
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SkillCard title="Languages" items={skills.languages} />
            <SkillCard title="Frameworks" items={skills.frameworks} />
            <SkillCard title="Databases" items={skills.databases} />
            <SkillCard title="Tools" items={skills.tools} />
            <SkillCard title="Operating Systems" items={skills.operatingSystems} />
            <SkillCard title="Concepts" items={skills.concepts} />
          </div>
        </div>

        <aside className="hidden md:block">
          <div className="p-4 rounded-xl bg-surface-secondary dark:bg-darkSurface2">
            <h3 className="text-subheading font-medium">How to read</h3>
            <p className="mt-2 text-body text-text-secondary">No percentages. Categories only — recruiters can scan quickly.</p>
          </div>
        </aside>
      </Container>
    </SectionWrapper>
  )
}

export default SkillsSection
