function Footer() {
  const links = ['Privacy', 'Terms', 'Blog', 'Docs', 'Status']

  return (
    <footer className="border-t border-white/10 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">

        <div className="text-2xl font-extrabold bg-gradient-to-r from-purple-500 to-emerald-400 bg-clip-text text-transparent">
          FlowSync
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {links.map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm text-gray-600 hover:text-gray-400 transition-colors"
            >
              {link}
            </a>
          ))}
        </div>

        <p className="text-sm text-gray-700">© 2026 FlowSync Inc.</p>

      </div>
    </footer>
  )
}

export default Footer