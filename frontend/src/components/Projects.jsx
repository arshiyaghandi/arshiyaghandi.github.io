import { useState, useMemo, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiGithub, FiArrowUpRight, FiLayers, FiX, FiExternalLink } from 'react-icons/fi'

const FEATURED_FILTERS = ['All', 'Kafka', 'Spring Boot', 'PostgreSQL', 'Docker']

function ProjectCard({ project, index, onSelect }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const techList = Array.isArray(project.tech)
    ? project.tech
    : project.tech
    ? [project.tech]
    : []

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.99 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onSelect(project)}
      className="group relative flex flex-col justify-between p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 hover:border-sky-500/40 hover:bg-zinc-900/85 transition-all cursor-pointer overflow-hidden"
    >
      {/* Mouse-tracking spotlight glow */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(380px circle at ${mousePos.x}px ${mousePos.y}px, rgba(56, 189, 248, 0.1), transparent 70%)`,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-zinc-950 border border-zinc-800 group-hover:border-sky-500/40 group-hover:scale-105 flex items-center justify-center text-xs font-mono text-sky-400 transition-all">
              0{index + 1}
            </span>
            <div>
              <h3 className="text-lg font-semibold text-white group-hover:text-sky-300 transition-colors">
                {project.title}
              </h3>
              {project.subtitle && (
                <p className="text-xs font-mono text-zinc-500 mt-0.5">
                  {project.subtitle}
                </p>
              )}
            </div>
          </div>

          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="p-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600 transition-colors"
              title={`Open ${project.title} on GitHub`}
              aria-label={`Open ${project.title} on GitHub`}
            >
              <FiArrowUpRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          )}
        </div>

        <p className="text-sm text-zinc-400 leading-relaxed mb-6">
          {project.description}
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-between gap-3 pt-4 border-t border-zinc-800/60">
        <div className="flex flex-wrap gap-1.5">
          {techList.map((t, i) => (
            <span
              key={i}
              className="text-[11px] font-mono bg-zinc-950 border border-zinc-800 text-zinc-300 px-2.5 py-1 rounded-md group-hover:border-zinc-700/80 transition-colors"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects({ projects }) {
  const [selectedTech, setSelectedTech] = useState('All')
  const [activeProject, setActiveProject] = useState(null)

  const filteredProjects = useMemo(() => {
    if (!projects) return []
    if (selectedTech === 'All') return projects
    return projects.filter((p) => {
      const list = Array.isArray(p.tech) ? p.tech : p.tech ? [p.tech] : []
      return list.some((t) => t.toLowerCase().includes(selectedTech.toLowerCase()))
    })
  }, [projects, selectedTech])

  useEffect(() => {
    if (!activeProject) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeProject])

  if (!projects || projects.length === 0) return null

  return (
    <section id="projects" className="py-24 border-t border-zinc-800/70 scroll-mt-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-xs font-mono uppercase tracking-widest text-sky-400">
            Selected Work
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1.5">
            Featured Projects
          </h2>
          <p className="text-sm text-zinc-400 mt-2 max-w-lg">
            Click any project to inspect its architecture details, or jump directly to the repository.
          </p>
        </motion.div>

        {/* Tech Filter Pills */}
        <div className="flex flex-wrap gap-1.5 bg-zinc-900/70 border border-zinc-800 rounded-xl p-1">
          {FEATURED_FILTERS.map((tech) => {
            const active = selectedTech === tech
            return (
              <button
                key={tech}
                onClick={() => setSelectedTech(tech)}
                className={`relative px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                  active ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-zinc-800 border border-zinc-700/70 rounded-lg -z-10"
                  />
                )}
                {tech}
              </button>
            )
          })}
        </div>
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              onSelect={setActiveProject}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={activeProject.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
                    <FiLayers size={18} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {activeProject.title}
                    </h3>
                    {activeProject.subtitle && (
                      <p className="text-xs font-mono text-sky-400 mt-0.5">
                        {activeProject.subtitle}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => setActiveProject(null)}
                  className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors cursor-pointer"
                  aria-label="Close project details"
                >
                  <FiX size={18} />
                </button>
              </div>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6">
                {activeProject.description}
              </p>

              <div className="mb-7">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {(Array.isArray(activeProject.tech)
                    ? activeProject.tech
                    : [activeProject.tech]
                  )
                    .filter(Boolean)
                    .map((t, i) => (
                      <span
                        key={i}
                        className="text-xs font-mono bg-zinc-900 border border-zinc-800 text-zinc-200 px-3 py-1.5 rounded-lg"
                      >
                        {t}
                      </span>
                    ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-5 border-t border-zinc-800/80">
                <button
                  onClick={() => setActiveProject(null)}
                  className="px-4 py-2 text-sm text-zinc-400 hover:text-white rounded-xl hover:bg-zinc-900 transition-colors cursor-pointer"
                >
                  Close
                </button>
                {activeProject.url && (
                  <a
                    href={activeProject.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-zinc-950 text-sm font-semibold rounded-xl transition-colors"
                  >
                    <FiGithub size={16} />
                    <span>View Repository</span>
                    <FiExternalLink size={14} />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
