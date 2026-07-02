import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-orange-600 text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center">
            <img src="/src/assets/images/png-02.png" alt="BuildRight Logo" className="h-10 w-auto" />
          </Link>
          
          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              <Link to="/" className="hover:text-orange-200 transition">Home</Link>
              <Link to="/services" className="hover:text-orange-200 transition">Services</Link>
              <Link to="/projects" className="hover:text-orange-200 transition">Projects</Link>
              <Link to="/about" className="hover:text-orange-200 transition">About</Link>
              <Link to="/contact" className="hover:text-orange-200 transition">Contact</Link>
            </div>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-orange-700">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link to="/" className="block px-3 py-2 hover:bg-orange-800 rounded">Home</Link>
            <Link to="/services" className="block px-3 py-2 hover:bg-orange-800 rounded">Services</Link>
            <Link to="/projects" className="block px-3 py-2 hover:bg-orange-800 rounded">Projects</Link>
            <Link to="/about" className="block px-3 py-2 hover:bg-orange-800 rounded">About</Link>
            <Link to="/contact" className="block px-3 py-2 hover:bg-orange-800 rounded">Contact</Link>
          </div>
        </div>
      )}
    </nav>
  )
}
