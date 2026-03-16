function CTA() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="relative bg-[#111118] border border-purple-500/30 rounded-3xl px-8 py-20 text-center overflow-hidden">

          {/* Glow */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[500px] h-[300px] bg-purple-600/10 rounded-full blur-[80px]" />
          </div>

          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
              Ready to{' '}
              <span className="bg-gradient-to-r from-purple-500 to-emerald-400 bg-clip-text text-transparent">
                ship faster?
              </span>
            </h2>
            <p className="text-gray-400 font-light text-lg max-w-md mx-auto mb-10">
              Join 10,000+ teams already using FlowSync to do the best work of their lives.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-10 py-4 rounded-xl transition-all hover:-translate-y-1 shadow-lg shadow-purple-500/30 text-base">
                Start free trial →
              </button>
              <button className="border border-white/10 hover:border-white/25 hover:bg-white/5 text-white font-light px-10 py-4 rounded-xl transition-all hover:-translate-y-1 text-base">
                Talk to sales
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default CTA