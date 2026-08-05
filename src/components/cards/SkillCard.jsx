import TechnologyBadge from '../ui/TechnologyBadge'

const SkillCard = ({ title, items = [] }) => {
  return (
    <div className="p-4 rounded-xl bg-surface dark:bg-darkSurface2 shadow-inner">
      <h4 className="text-subheading font-medium mb-3">{title}</h4>
      <div className="flex flex-wrap gap-3">
        {items.map((it) => (
          <TechnologyBadge key={it}>{it}</TechnologyBadge>
        ))}
      </div>
    </div>
  )
}

export default SkillCard
