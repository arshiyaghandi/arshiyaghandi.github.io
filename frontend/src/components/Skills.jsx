import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiCode,
  FiDatabase,
  FiLayers,
  FiTerminal,
  FiCheckCircle,
  FiCpu,
} from 'react-icons/fi'

const CATEGORY_META = {
  language: { label: 'Languages', group: 'core', color: 'text-amber-400', dot: 'bg-amber-400', icon: FiCode },
  framework: { label: 'Frameworks & API', group: 'core', color: 'text-sky-400', dot: 'bg-sky-400', icon: FiCpu },
  database: { label: 'Databases', group: 'data', color: 'text-emerald-400', dot: 'bg-emerald-400', icon: FiDatabase },
  messaging: { label: 'Messaging', group: 'data', color: 'text-violet-400', dot: 'bg-violet-400', icon: FiDatabase },
  architecture: { label: 'Architecture', group: 'architecture', color: 'text-rose-400', dot: 'bg-rose-400', icon: FiLayers },
  devops: { label: 'DevOps', group: 'tooling', color: 'text-cyan-400', dot: 'bg-cyan-400', icon: FiTerminal },
  testing: { label: 'Testing', group: 'tooling', color: 'text-teal-400', dot: 'bg-teal-400', icon: FiCheckCircle },
}

const FILTER_TABS = [
  { id: 'all', label: 'All Stack' },
  { id: 'core', label: 'Java & Spring' },
  { id: 'data', label: 'Data & Kafka' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'tooling', label: 'DevOps & QA' },
]

export default function Skills({ skills }) {
  const [activeTab, setActiveTab] = useState('all')

  const normalized = useMemo(() => {
    if (!skills) return []
    return skills.map((s) =>
      typeof s === 'string'
        ? { name: s, category: 'framework' }
        : { name: s.name, category: s.category || 'framework' }
    )
  }, [skills])

  const filtered = useMemo(() => {
    if (activeTab === 'all') return normalized
    return normalized.filter(
      (s) => (CATEGORY_META[s.category]?.group || 'core') === activeTab
    )
  }, [normalized, activeTab])

  if (!skills || skills.length === 0) return null

  return (
    <section id="skills" className="py-24 border-t border-zinc-800/70 scroll-mt-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-xs font-mono uppercase tracking-widest text-sky-400">
            Tech Stack
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1.5">
            Skills &amp; Technologies
          </h2>
          <p className="text-sm text-zinc-400 mt-2 max-w-lg">
            Production-tested tools for building reactive services, event-driven pipelines, and resilient financial backends.
          </p>
        </motion.div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-1.5 bg-zinc-900/70 border border-zinc-800 rounded-xl p-1">
          {FILTER_TABS.map((tab) => {
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                  active ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skillFilterPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-zinc-800 border border-zinc-700/70 rounded-lg -z-10"
                  />
                )}
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      <motion.div
        layout
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((skill, idx) => {
            const meta = CATEGORY_META[skill.category] || CATEGORY_META.framework
            const Icon = meta.icon
            return (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, y: 12, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25, delay: Math.min(idx * 0.025, 0.2) }}
                whileHover={{ y: -3, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="group flex items-center justify-between gap-3 p-3.5 rounded-xl bg-zinc-900/50 border border-zinc-800/80 hover:border-sky-500/30 hover:bg-zinc-900/90 hover:shadow-lg hover:shadow-sky-500/5 transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-zinc-950 border border-zinc-800 group-hover:border-zinc-700 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                    <Icon size={15} className={meta.color} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-zinc-100 truncate">
                      {skill.name}
                    </p>
                    <p className="text-[11px] font-mono text-zinc-500 truncate">
                      {meta.label}
                    </p>
                  </div>
                </div>
                <span className={`w-1.5 h-1.5 rounded-full ${meta.dot} opacity-60 group-hover:opacity-100 group-hover:scale-125 transition-all shrink-0`} />
              </motion.div>
            )
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
