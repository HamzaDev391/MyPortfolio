const TechnologyBadge = ({ children }) => {
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-surface-secondary dark:bg-darkSurface2 text-text-secondary">
      {children}
    </span>
  )
}

export default TechnologyBadge
