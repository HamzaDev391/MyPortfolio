const InterestCard = ({ Icon, title, shortDescription, why }) => {
  return (
    <article className="p-6 rounded-xl border bg-surface dark:bg-darkSurface2 hover:shadow-soft transition-shadow">
      <div className="flex items-start gap-4">
        {Icon ? (
          <div className="p-2 rounded-md bg-surface-secondary dark:bg-darkSurface p-1">
            <Icon className="w-6 h-6 text-primary" aria-hidden />
          </div>
        ) : null}

        <div>
          <h3 className="text-subheading font-semibold">{title}</h3>
          <p className="mt-2 text-body text-text-secondary">{shortDescription}</p>
        </div>
      </div>

      <div className="mt-4">
        <h4 className="text-sm font-medium">Why it matters</h4>
        <p className="mt-2 text-text-secondary">{why}</p>
      </div>
    </article>
  )
}

export default InterestCard
