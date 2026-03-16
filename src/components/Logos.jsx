function Logos() {
  const logos = ['Vercel', 'Stripe', 'Linear', 'Notion', 'Figma', 'Loom']

  return (
    <section className="border-t border-b border-white/10 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-center text-xs text-gray-600 uppercase tracking-widest mb-8">
          Trusted by 10,000+ teams at
        </p>
        <div className="flex flex-wrap justify-center items-center gap-10">
          {logos.map((logo) => (
            <span
              key={logo}
              className="text-lg font-bold text-gray-700 hover:text-gray-400 transition-colors cursor-default tracking-tight"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Logos