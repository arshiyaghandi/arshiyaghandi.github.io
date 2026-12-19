import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { FiCommand, FiMenu, FiX } from 'react-icons/fi'

const NAV_LINKS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export default function Navbar({ onOpenCommandPalette }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('about')

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)

      const scrollPos = window.scrollY + 180
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id)
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_LINKS[i].id)
          break
        }
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#09090b]/85 backdrop-blur-xl border-b border-zinc-800/70 shadow-lg shadow-black/30'
          : 'bg-transparent'
      }`}
    >
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 origin-left"
      />

      <nav className="max-w-5xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#about"
          className="group flex items-center gap-2.5 text-white font-bold tracking-tight"
        >
          <span className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 group-hover:border-sky-500/60 flex items-center justify-center text-xs font-mono text-sky-400 transition-colors">
            AG
          </span>
          <span className="hidden sm:inline text-sm font-semibold text-zinc-200 group-hover:text-white transition-colors">
            arshia.dev
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-1 bg-zinc-900/60 border border-zinc-800/80 rounded-full p-1 backdrop-blur-md">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-zinc-800 rounded-full -z-10 border border-zinc-700/60"
                  />
                )}
                {link.label}
              </a>
            )
          })}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenCommandPalette}
            className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 text-xs font-mono text-zinc-400 hover:text-zinc-100 bg-zinc-900/80 hover:bg-zinc-800/80 border border-zinc-800 rounded-lg transition-colors cursor-pointer"
            title="Open quick command palette (Ctrl+K)"
          >
            <FiCommand size={12} className="text-sky-400" />
            <span>K</span>
          </button>

          <a
            href="#contact"
            className="hidden md:inline-flex items-center px-3.5 py-1.5 text-xs font-medium bg-sky-500 hover:bg-sky-400 text-zinc-950 rounded-lg transition-colors"
          >
            Hire Me
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-[#09090b]/95 backdrop-blur-xl border-b border-zinc-800 overflow-hidden"
          >
            <div className="px-6 py-4 space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-sky-500/10 text-sky-400'
                        : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                    }`}
                  >
                    {link.label}
                  </a>
                )
              })}
              <button
                onClick={() => {
                  setMenuOpen(false)
                  onOpenCommandPalette()
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-mono text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors"
              >
                <span>Quick Actions</span>
                <span className="text-xs text-sky-400">⌘K</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
