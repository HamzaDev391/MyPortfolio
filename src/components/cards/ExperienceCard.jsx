import TechnologyBadge from '../ui/TechnologyBadge'

const ExperienceCard = ({ item }) => {
  return (
    <article className="p-4 rounded-xl bg-surface dark:bg-darkSurface2 shadow-inner hover:shadow-soft transition-shadow">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-subheading font-semibold">{item.role}</h3>
          <div className="text-sm text-text-secondary">{item.company} — {item.location}</div>
        </div>
        <div className="text-sm text-text-secondary">{item.duration}</div>
      </header>

      <p className="mt-3 text-body text-text-secondary">{item.shortDescription}</p>

      <div className="mt-3">
        <h4 className="text-sm font-medium">Technologies</h4>
        <div className="mt-2 flex flex-wrap gap-2">
          {item.technologies.map((t) => (
            <TechnologyBadge key={t}>{t}</TechnologyBadge>
          ))}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <h4 className="text-sm font-medium">Responsibilities</h4>
          <ul className="mt-2 text-text-secondary list-disc list-inside space-y-1">
            {item.responsibilities.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-medium">Key learnings</h4>
          <ul className="mt-2 text-text-secondary list-disc list-inside space-y-1">
            {item.learnings.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}

export default ExperienceCard
