import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiGithub, FiLinkedin, FiCopy, FiArrowUpRight } from 'react-icons/fi'

export default function Footer({ data, onCopy }) {
  if (!data) return null

  return (
    <footer id="contact" className="border-t border-zinc-800/70 bg-zinc-950/60 scroll-mt-20">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Left CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-6"
          >
            <span className="text-xs font-mono uppercase tracking-widest text-sky-400">
              Contact
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1.5 mb-3">
              Let&apos;s build something reliable.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-md mb-6">
              Looking for a Java backend engineer experienced with Spring Boot, WebFlux, and distributed systems? Reach out directly or connect on LinkedIn.
            </p>
            <motion.a
              href={`mailto:${data.email}`}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-zinc-950 text-sm font-semibold rounded-xl transition-colors shadow-lg shadow-sky-500/15 hover:shadow-sky-400/30"
            >
              <FiMail size={16} />
              <span>Send an Email</span>
            </motion.a>
          </motion.div>

          {/* Right Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            <motion.button
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onCopy(data.email, 'Email copied to clipboard')}
              className="group flex items-center justify-between p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:border-sky-500/35 hover:bg-zinc-900 text-left transition-colors cursor-pointer"
              title="Copy email address"
            >
              <div className="min-w-0 pr-2">
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 mb-1">
                  <FiMail size={13} className="text-sky-400" />
                  <span>Email</span>
                </div>
                <p className="text-sm text-zinc-200 truncate">{data.email}</p>
              </div>
              <FiCopy size={15} className="text-zinc-500 group-hover:text-sky-400 shrink-0 transition-colors" />
            </motion.button>

            <motion.button
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onCopy(data.phone, 'Phone number copied')}
              className="group flex items-center justify-between p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:border-sky-500/35 hover:bg-zinc-900 text-left transition-colors cursor-pointer"
              title="Copy phone number"
            >
              <div className="min-w-0 pr-2">
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 mb-1">
                  <FiPhone size={13} className="text-sky-400" />
                  <span>Phone</span>
                </div>
                <p className="text-sm text-zinc-200 truncate font-mono">{data.phone}</p>
              </div>
              <FiCopy size={15} className="text-zinc-500 group-hover:text-sky-400 shrink-0 transition-colors" />
            </motion.button>

            <motion.a
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              href={data.github}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:border-sky-500/35 hover:bg-zinc-900 transition-colors"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 mb-1">
                  <FiGithub size={13} className="text-sky-400" />
                  <span>GitHub</span>
                </div>
                <p className="text-sm text-zinc-200">@arshiyaghandi</p>
              </div>
              <FiArrowUpRight size={16} className="text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </motion.a>

            <motion.a
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              href={data.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:border-sky-500/35 hover:bg-zinc-900 transition-colors"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 mb-1">
                  <FiLinkedin size={13} className="text-sky-400" />
                  <span>LinkedIn</span>
                </div>
                <p className="text-sm text-zinc-200">Arshia Ghandi</p>
              </div>
              <FiArrowUpRight size={16} className="text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </motion.a>
          </motion.div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 mt-14 border-t border-zinc-800/70 text-xs text-zinc-500 font-mono">
          <span>© {new Date().getFullYear()} {data.name}</span>
          <span>Built with React 19 &amp; Tailwind CSS · Press ⌘K for shortcuts</span>
        </div>
      </div>
    </footer>
  )
}
