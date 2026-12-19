import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiSearch,
  FiUser,
  FiCpu,
  FiBriefcase,
  FiFolder,
  FiMail,
  FiGithub,
  FiLinkedin,
  FiCopy,
  FiCornerDownLeft,
  FiX,
} from 'react-icons/fi'

export default function CommandPalette({ open, onClose, data, onCopy }) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)

  const actions = useMemo(() => {
    const base = [
      { id: 'about', label: 'Go to About', category: 'Navigation', icon: FiUser, run: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'skills', label: 'Go to Skills & Technologies', category: 'Navigation', icon: FiCpu, run: () => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'experience', label: 'Go to Experience', category: 'Navigation', icon: FiBriefcase, run: () => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'projects', label: 'Go to Projects', category: 'Navigation', icon: FiFolder, run: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'contact', label: 'Go to Contact', category: 'Navigation', icon: FiMail, run: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) },
    ]

    if (data?.email) {
      base.push({
        id: 'copy-email',
        label: `Copy Email (${data.email})`,
        category: 'Quick Actions',
        icon: FiCopy,
        run: () => onCopy(data.email, 'Email copied to clipboard'),
      })
    }
    if (data?.phone) {
      base.push({
        id: 'copy-phone',
        label: `Copy Phone (${data.phone})`,
        category: 'Quick Actions',
        icon: FiCopy,
        run: () => onCopy(data.phone, 'Phone number copied'),
      })
    }
    if (data?.github) {
      base.push({
        id: 'github',
        label: 'Open GitHub Profile',
        category: 'External',
        icon: FiGithub,
        run: () => window.open(data.github, '_blank', 'noopener,noreferrer'),
      })
    }
    if (data?.linkedin) {
      base.push({
        id: 'linkedin',
        label: 'Open LinkedIn Profile',
        category: 'External',
        icon: FiLinkedin,
        run: () => window.open(data.linkedin, '_blank', 'noopener,noreferrer'),
      })
    }

    return base
  }, [data, onCopy])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return actions
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.category.toLowerCase().includes(q)
    )
  }, [actions, query])

  useEffect(() => {
    setSelectedIndex(0)
  }, [query, open])

  useEffect(() => {
    if (!open) {
      setQuery('')
      return
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        )
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault()
        filtered[selectedIndex].run()
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, filtered, selectedIndex, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center pt-[15vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl shadow-black/60 overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-800/80">
              <FiSearch className="text-zinc-500 shrink-0" size={18} />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search..."
                className="w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none"
              />
              <button
                onClick={onClose}
                className="p-1 text-zinc-500 hover:text-zinc-200 rounded-md transition-colors"
                aria-label="Close command palette"
              >
                <FiX size={16} />
              </button>
            </div>

            <div className="max-h-72 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-sm text-zinc-500">
                  No matching commands found.
                </div>
              ) : (
                filtered.map((action, idx) => {
                  const Icon = action.icon
                  const isActive = idx === selectedIndex
                  return (
                    <button
                      key={action.id}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        action.run()
                        onClose()
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-sm transition-colors ${
                        isActive
                          ? 'bg-sky-500/15 text-sky-300'
                          : 'text-zinc-300 hover:bg-zinc-900'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon
                          size={16}
                          className={isActive ? 'text-sky-400' : 'text-zinc-500'}
                        />
                        <span>{action.label}</span>
                      </span>
                      <span className="flex items-center gap-2 text-[11px] font-mono text-zinc-500">
                        <span>{action.category}</span>
                        {isActive && <FiCornerDownLeft size={12} className="text-sky-400" />}
                      </span>
                    </button>
                  )
                })
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-zinc-800/80 bg-zinc-900/40 flex items-center justify-between text-[11px] text-zinc-500 font-mono">
              <span>↑↓ navigate · ↵ select</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
