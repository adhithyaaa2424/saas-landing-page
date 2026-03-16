function Hero() {
  return (
    <section className="relative px-6 pt-28 pb-20 text-center overflow-hidden">

      {/* Background glow orbs */}
      <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-[200px] right-[-80px] w-[400px] h-[400px] bg-emerald-500/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-medium px-4 py-1.5 rounded-full mb-8">
          <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse" />
          Introducing FlowSync 2.0 — Now with AI automation
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-tight mb-6">
          Ship products{' '}
          <span className="bg-gradient-to-r from-purple-500 to-emerald-400 bg-clip-text text-transparent">
            3× faster
          </span>{' '}
          as a team
        </h1>

        {/* Subheadline */}
        <p className="text-lg text-gray-400 font-light max-w-xl mx-auto mb-10 leading-relaxed">
          The collaboration workspace that connects your tasks, docs, and team — without the chaos of switching tools.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-4">
          <button className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-8 py-3.5 rounded-xl transition-all hover:-translate-y-1 shadow-lg shadow-purple-500/30">
            Start free trial →
          </button>
          <button className="border border-white/10 hover:border-white/25 hover:bg-white/5 text-white font-light px-8 py-3.5 rounded-xl transition-all hover:-translate-y-1">
            ▶ Watch 2-min demo
          </button>
        </div>

        {/* Trust note */}
        <p className="text-xs text-white-600">
          No credit card required · 14-day free trial · Cancel anytime
        </p>

        {/* Dashboard Mockup */}
        <div className="mt-16 relative">
          <div className="absolute inset-0 bg-purple-600/10 blur-[60px] rounded-3xl pointer-events-none" />
          <div className="relative bg-[#111118] border border-white/10 rounded-2xl overflow-hidden">
            
            {/* Browser bar */}
            <div className="bg-[#16161f] border-b border-white/10 px-4 py-3 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <div className="flex-1 bg-[#0a0a0f] border border-white/10 rounded-md px-3 py-1 text-xs text-gray-600 text-center mx-2">
                app.flowsync.io/dashboard
              </div>
            </div>

            {/* Dashboard content */}
            <div className="grid grid-cols-4 min-h-[300px]">
              
              {/* Sidebar */}
              <div className="col-span-1 bg-[#16161f] border-r border-white/10 p-4">
                <p className="text-[10px] text-gray-600 uppercase tracking-widest mb-3">Workspace</p>
                {['Dashboard', 'Projects', 'Analytics', 'Team'].map((item, i) => (
                  <div key={item} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs mb-1 cursor-pointer ${i === 0 ? 'bg-purple-500/15 text-purple-300' : 'text-gray-500 hover:text-gray-300'}`}>
                    <div className={`w-2 h-2 rounded-sm ${i === 0 ? 'bg-purple-500' : i === 1 ? 'bg-emerald-500' : i === 2 ? 'bg-pink-500' : 'bg-gray-600'}`} />
                    {item}
                  </div>
                ))}
              </div>

              {/* Main area */}
              <div className="col-span-3 p-5">
                <p className="text-sm font-bold text-white mb-4">Welcome, Adhi 👋</p>
                
                {/* Stat cards */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {[
                    { label: 'Active tasks', value: '24', change: '↑ 12%' },
                    { label: 'Team velocity', value: '94%', change: '↑ 8%' },
                    { label: 'On-time delivery', value: '98%', change: '↑ All time high' },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-[#16161f] border border-white/10 rounded-xl p-3">
                      <p className="text-[10px] text-gray-600 uppercase tracking-wider mb-1">{stat.label}</p>
                      <p className="text-lg font-bold text-white">{stat.value}</p>
                      <p className="text-[10px] text-emerald-400">{stat.change}</p>
                    </div>
                  ))}
                </div>

                {/* Chart bars */}
                <div className="bg-[#16161f] border border-white/10 rounded-xl p-4">
                  <p className="text-[10px] text-gray-600 uppercase tracking-wider mb-3">Weekly output</p>
                  <div className="flex items-end gap-2 h-16">
                    {[55, 72, 45, 88, 64, 95, 78].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-sm"
                        style={{
                          height: `${h}%`,
                          background: i === 5
                            ? 'linear-gradient(180deg, #8b5cf6, #06d6a0)'
                            : 'rgba(139,92,246,0.4)'
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero