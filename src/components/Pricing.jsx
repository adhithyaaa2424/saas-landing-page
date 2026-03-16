const plans = [
  {
    name: 'Starter',
    price: '0',
    period: 'Free forever',
    features: ['Up to 3 projects', '5 team members', 'Basic analytics', '2GB storage'],
    cta: 'Get started free',
    featured: false,
  },
  {
    name: 'Pro',
    price: '29',
    period: 'per seat / month',
    features: ['Unlimited projects', 'Unlimited members', 'Advanced analytics', 'AI automation', '100GB storage', 'Priority support'],
    cta: 'Start 14-day trial →',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: null,
    period: 'Volume discounts available',
    features: ['Everything in Pro', 'SSO / SAML', 'Dedicated support', 'Custom integrations', 'SLA guarantee'],
    cta: 'Talk to sales',
    featured: false,
  },
]

function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-purple-400 bg-purple-500/10 border border-purple-500/20 px-3 py-1 rounded-full">
            Pricing
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mt-5 mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-gray-400 font-light text-lg max-w-md mx-auto">
            Start free. Scale when you're ready. No hidden fees, ever.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 border transition-all hover:-translate-y-1 duration-200
                ${plan.featured
                  ? 'bg-purple-500/8 border-purple-500/40'
                  : 'bg-white/[0.03] border-white/10'
                }`}
            >
              {/* Popular badge */}
              {plan.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-purple-600 text-white text-xs font-semibold px-4 py-1 rounded-full whitespace-nowrap">
                  Most Popular
                </div>
              )}

              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">
                {plan.name}
              </p>

              <div className="mb-1">
                {plan.price !== null ? (
                  <span className="text-5xl font-extrabold text-white tracking-tight">
                    <span className="text-lg font-normal align-super">$</span>
                    {plan.price}
                  </span>
                ) : (
                  <span className="text-4xl font-extrabold text-white tracking-tight">
                    Custom
                  </span>
                )}
              </div>

              <p className="text-xs text-gray-600 mb-8">{plan.period}</p>

              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-gray-400 font-light border-b border-white/5 pb-3 last:border-0">
                    <span className="text-emerald-400 text-xs">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-xl text-sm font-medium transition-all
                  ${plan.featured
                    ? 'bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-500/25'
                    : 'border border-white/10 hover:border-white/25 hover:bg-white/5 text-white'
                  }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Pricing