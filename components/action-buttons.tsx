export default function ActionButtons() {
  const actions = [
    { label: "List Your Property Free", emoji: "🏠" },
    { label: "Become Our Response Partner", emoji: "🤝" },
    { label: "One MyKamra", emoji: "⭐" },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-12">
      {actions.map((action) => (
        <button
          key={action.label}
          className="group glass rounded-xl p-6 hover:bg-white/20 transition-all border border-white/20 hover:border-primary/50 text-left"
        >
          <div className="text-2xl mb-3">{action.emoji}</div>
          <p className="font-semibold text-white group-hover:text-primary transition-colors">{action.label}</p>
        </button>
      ))}
    </div>
  )
}
