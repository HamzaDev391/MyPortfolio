import Container from '../layout/Container'
import SectionWrapper from '../layout/SectionWrapper'
import InterestCard from '../cards/InterestCard'
import { beyondCode } from '../../content/beyondCode'
import { Star, Terminal, Cpu } from 'lucide-react'

const ICON_MAP = {
  star: Star,
  terminal: Terminal,
  cpu: Cpu,
}

const BeyondCodeSection = () => {
  return (
    <SectionWrapper id="beyond-code">
      <Container>
        <h2 className="text-section-heading font-semibold">Beyond Code</h2>
        <p className="mt-2 text-body text-text-secondary max-w-3xl">
          Interests that shape my approach to engineering — curiosity-driven, practice-oriented,
          and focused on continuous improvement.
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {beyondCode.map((item) => {
            const Icon = ICON_MAP[item.iconKey] || null
            return (
              <InterestCard
                key={item.id}
                Icon={Icon}
                title={item.title}
                shortDescription={item.shortDescription}
                why={item.whyItMatters}
              />
            )
          })}
        </div>
      </Container>
    </SectionWrapper>
  )
}

export default BeyondCodeSection
