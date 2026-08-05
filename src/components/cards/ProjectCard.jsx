import TechnologyBadge from '../ui/TechnologyBadge'

const ProjectCard = ({ project }) => {
  const demoAvailable = Boolean(project.demo)

  return (
    <article className="p-6 rounded-xl bg-surface dark:bg-darkSurface2 shadow-inner hover:shadow-soft transition-shadow">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-subheading font-semibold">{project.title}</h3>
          <div className="text-sm text-text-secondary">{project.status}</div>
        </div>
        <div className="text-sm text-text-secondary">{project.id}</div>
      </header>

      <p className="mt-3 text-body text-text-secondary">{project.shortDescription}</p>

      <div className="mt-4">
        <h4 className="text-sm font-medium">Technologies</h4>
        <div className="mt-2 flex flex-wrap gap-2">
          {project.technologies.map((t) => (
            <TechnologyBadge key={t}>{t}</TechnologyBadge>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h4 className="text-sm font-medium">Key challenge</h4>
          <p className="mt-2 text-text-secondary">{project.keyChallenge}</p>
        </div>
        <div>
          <h4 className="text-sm font-medium">Future plans</h4>
          <p className="mt-2 text-text-secondary">{project.futurePlans}</p>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-3">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-md border bg-transparent text-text"
        >
          GitHub
        </a>

        <button
          disabled={!demoAvailable}
          className={`px-4 py-2 rounded-md ${
            demoAvailable ? 'bg-primary text-white' : 'bg-surface-secondary text-text-secondary cursor-not-allowed'
          }`}
          onClick={() => {
            if (demoAvailable) window.open(project.demo, '_blank')
          }}
        >
          {demoAvailable ? 'Live Demo' : 'Coming Soon'}
        </button>
      </div>
    </article>
  )
}

export default ProjectCard
