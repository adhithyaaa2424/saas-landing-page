const testimonials = [
  {
    stars: 5,
    text: 'FlowSync completely replaced Jira and Notion for us. Our sprint planning now takes 20 minutes instead of 2 hours. It just gets out of the way.',
    name: 'Sara Rodriguez',
    role: 'Head of Product, Vercel',
    initials: 'SR',
    color: 'bg-purple-600',
  },
  {
    stars: 5,
    text: 'The AI automation alone saves us 6 hours a week. It writes our standups, flags at-risk tasks, and even drafts release notes. Genuinely magical.',
    name: 'Marcus Kim',
    role: 'Engineering Manager, Stripe',
    initials: 'MK',
    color: 'bg-emerald-600',
  },
  {
    stars: 5,
    text: 'We evaluated 12 tools before FlowSync. Nothing came close. Our 40-person team was onboarded in a single afternoon. Zero complaints since.',
    name: 'Ava Liu',
    role: 'CTO, Linear',
    initials: 'AL',
    color: 'bg-pink-600',
  },
]

function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-purple-400 bg-purple-500/10 border border-purple-500/20 px-3 py-1 rounded-full">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mt-5 mb-4">
            Loved by product teams worldwide
          </h2>
          <p className="text-gray-400 font-light text-lg max-w-md mx-auto">
            Don't take our word for it — here's what our users say.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white/[0.03] border border-white/10 rounded-2xl p-7 hover:border-white/20 hover:-translate-y-1 transition-all duration-200"
            >
              <div className="text-yellow-400 text-sm tracking-widest mb-4">
                {'★'.repeat(t.stars)}
              </div>
              <p className="text-gray-400 text-sm font-light leading-relaxed italic mb-6">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full ${t.color} flex items-center justify-center text-xs font-semibold text-white`}>
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{t.name}</p>
                  <p className="text-xs text-gray-600">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Testimonials