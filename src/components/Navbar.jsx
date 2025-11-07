import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <button
          onClick={() => scrollToSection('hero')}
          className={`text-2xl font-bold transition-colors ${
            scrolled ? 'text-emerald-600' : 'text-white'
          }`}
        >
          CallCoach AI
        </button>
        <div className="flex gap-8">
          <button
            onClick={() => scrollToSection('como-funciona')}
            className={`font-medium transition-colors hover:text-emerald-500 ${
              scrolled ? 'text-gray-700' : 'text-white'
            }`}
          >
            Como Funciona
          </button>
          <button
            onClick={() => scrollToSection('hero')}
            className={`px-6 py-2 rounded-full font-medium transition-all ${
              scrolled
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'bg-white text-emerald-600 hover:bg-gray-100'
            }`}
          >
            Começar
          </button>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navbar

