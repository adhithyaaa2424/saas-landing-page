const features = [
  {
    icon: '⚡',
    title: 'AI-powered automation',
    desc: 'Let AI handle recurring tasks, write standup summaries, and flag blockers before they derail your sprint.',
    color: 'bg-purple-500/15',
  },
  {
    icon: '🔗',
    title: 'Real-time collaboration',
    desc: 'Live cursors, instant comments, and conflict-free editing — your whole team in sync, always.',
    color: 'bg-emerald-500/10',
  },
  {
    icon: '📊',
    title: 'Deep analytics',
    desc: 'Understand your team velocity, predict delivery dates, and identify bottlenecks with a single glance.',
    color: 'bg-pink-500/10',
  },
  {
    icon: '🔔',
    title: 'Smart notifications',
    desc: 'Only get pinged when it actually matters. FlowSync learns your focus patterns and respects them.',
    color: 'bg-amber-500/10',
  },
  {
    icon: '🔌',
    title: '200+ integrations',
    desc: 'Connect GitHub, Slack, Figma, Jira, and 196 more tools in minutes, not days.',
    color: 'bg-blue-500/10',
  },
  {
    icon: '🔒',
    title: 'Enterprise-grade security',
    desc: 'SOC 2 Type II, GDPR compliant, SSO, and granular permission controls for every workspace.',
    color: 'bg-green-500/10',
  },
]

function Features() {
  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-purple-400 bg-purple-500/10 border border-purple-500/20 px-3 py-1 rounded-full">
            Features
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mt-5 mb-4">
            Everything your team needs,<br />nothing they don't
          </h2>
          <p className="text-gray-400 font-light text-lg max-w-xl">
            Purpose-built for modern product teams who value speed and clarity over feature bloat.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white/[0.03] border border-white/10 rounded-2xl p-7 hover:border-purple-500/40 hover:bg-white/[0.06] hover:-translate-y-1 transition-all duration-200 cursor-default"
            >
              <div className={`w-11 h-11 ${f.color} rounded-xl flex items-center justify-center text-xl mb-5`}>
                {f.icon}
              </div>
              <h3 className="text-white font-bold text-base mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm font-light leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Features