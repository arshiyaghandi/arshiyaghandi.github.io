import { motion } from 'framer-motion'
import { FiBriefcase, FiMapPin, FiCalendar, FiCheck } from 'react-icons/fi'

export default function Experience({ experiences }) {
  if (!experiences || experiences.length === 0) return null

  return (
    <section id="experience" className="py-24 border-t border-zinc-800/70 scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <span className="text-xs font-mono uppercase tracking-widest text-sky-400">
          Career
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1.5">
          Work Experience
        </h2>
      </motion.div>

      <div className="relative pl-6 sm:pl-8 space-y-8">
        {/* Animated Timeline Line */}
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-sky-400/70 via-zinc-700 to-transparent origin-top"
        />
        {experiences.map((exp, index) => (
          <motion.article
            key={index}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.1 }}
            whileHover={{ y: -2 }}
            className="relative group"
          >
            {/* Timeline Node with Pulse */}
            <span className="absolute -left-[31px] sm:-left-[39px] top-6 w-3.5 h-3.5 rounded-full bg-sky-400/30 animate-ping" />
            <span className="absolute -left-[31px] sm:-left-[39px] top-6 w-3.5 h-3.5 rounded-full bg-zinc-950 border-2 border-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.6)]" />

            <div className="p-6 sm:p-7 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 group-hover:border-sky-500/30 group-hover:bg-zinc-900/75 transition-all">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-white">
                    {exp.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2 text-sm">
                    <span className="inline-flex items-center gap-1.5 text-sky-400 font-medium">
                      <FiBriefcase size={14} />
                      {exp.company}
                    </span>
                    {exp.location && (
                      <span className="inline-flex items-center gap-1.5 text-zinc-400">
                        <FiMapPin size={14} className="text-zinc-500" />
                        {exp.location}
                      </span>
                    )}
                  </div>
                </div>

                {exp.date && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300 bg-zinc-950 border border-zinc-800 px-3 py-1.5 rounded-lg w-fit shrink-0">
                    <FiCalendar size={12} className="text-sky-400" />
                    {exp.date}
                  </span>
                )}
              </div>

              {exp.description && exp.description.length > 0 && (
                <ul className="space-y-3">
                  {exp.description.map((item, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: 0.15 + idx * 0.08 }}
                      className="flex items-start gap-3 text-sm text-zinc-300 leading-relaxed"
                    >
                      <span className="mt-1 w-4 h-4 rounded-full bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0">
                        <FiCheck size={10} />
                      </span>
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
