import { useState } from 'react'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-[#0a0a0f]/70 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        
        {/* Logo */}
        <div className="text-2xl font-extrabold bg-gradient-to-r from-purple-500 to-emerald-400 bg-clip-text text-transparent">
          FlowSync
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm text-gray-400 hover:text-white transition-colors">Features</a>
          <a href="#pricing" className="text-sm text-gray-400 hover:text-white transition-colors">Pricing</a>
          <a href="#testimonials" className="text-sm text-gray-400 hover:text-white transition-colors">Reviews</a>
          <button className="bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium px-5 py-2 rounded-lg transition-all hover:-translate-y-0.5">
            Get started →
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-400 hover:text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0a0a0f] px-6 py-4 flex flex-col gap-4">
          <a href="#features" className="text-sm text-gray-400 hover:text-white">Features</a>
          <a href="#pricing" className="text-sm text-gray-400 hover:text-white">Pricing</a>
          <a href="#testimonials" className="text-sm text-gray-400 hover:text-white">Reviews</a>
          <button className="bg-purple-600 text-white text-sm font-medium px-5 py-2 rounded-lg w-full">
            Get started →
          </button>
        </div>
      )}
    </nav>
  )
}

export default Navbar