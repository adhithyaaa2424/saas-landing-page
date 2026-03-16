const stats = [
  { value: '10K+', label: 'Teams shipped faster' },
  { value: '3×', label: 'Average velocity gain' },
  { value: '98%', label: 'Customer satisfaction' },
  { value: '99.9%', label: 'Guaranteed uptime SLA' },
]

function Stats() {
  return (
    <section className="border-t border-b border-white/10 bg-[#111118] py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
          {stats.map((s) => (
            <div key={s.label} className="text-center px-6 py-4">
              <p className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-purple-500 to-emerald-400 bg-clip-text text-transparent mb-2">
                {s.value}
              </p>
              <p className="text-sm text-gray-400 font-light">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats