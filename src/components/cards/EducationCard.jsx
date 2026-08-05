import TechnologyBadge from '../ui/TechnologyBadge'

const SectionList = ({ title, items = [] }) => (
  <div>
    <h4 className="text-sm font-medium">{title}</h4>
    <div className="mt-2 flex flex-wrap gap-2">
      {items.map((it) => (
        <TechnologyBadge key={it}>{it}</TechnologyBadge>
      ))}
    </div>
  </div>
)

const EducationCard = ({ item }) => {
  return (
    <article className="p-4 rounded-xl bg-surface dark:bg-darkSurface2 shadow-inner">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-subheading font-semibold">{item.university}</h3>
          <div className="text-sm text-text-secondary">{item.degree}</div>
        </div>
        <div className="text-sm text-text-secondary text-right">
          <div>{item.currentSemester}</div>
          <div className="mt-1">Expected: {item.expectedGraduation}</div>
        </div>
      </header>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <h4 className="text-sm font-medium">GPA</h4>
          <div className="mt-2 text-body text-text-secondary">{item.gpa}</div>
        </div>

        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <SectionList title="Core Computer Science" items={item.coursework.coreComputerScience} />
          <SectionList title="Mathematics" items={item.coursework.mathematics} />
          <SectionList title="Systems & Hardware" items={item.coursework.systemsAndHardware} />
        </div>
      </div>
    </article>
  )
}

export default EducationCard
