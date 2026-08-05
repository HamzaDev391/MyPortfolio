import Container from '../layout/Container'
import SectionWrapper from '../layout/SectionWrapper'
import ProjectCard from '../cards/ProjectCard'
import { projects } from '../../content/projects'

const FeaturedProjectsSection = () => {
  return (
    <SectionWrapper id="projects">
      <Container>
        <h2 className="text-section-heading font-semibold">Featured Projects</h2>
        <p className="mt-2 text-body text-text-secondary max-w-3xl">
          Selected projects demonstrating practical engineering and product thinking.
        </p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </Container>
    </SectionWrapper>
  )
}

export default FeaturedProjectsSection
