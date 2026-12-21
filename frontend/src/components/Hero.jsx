import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiArrowDown,
  FiMapPin,
  FiCopy,
  FiServer,
  FiActivity,
  FiLayers,
} from 'react-icons/fi'

const HIGHLIGHTS = [
  {
    icon: FiLayers,
    value: '12+',
    label: 'Microservices Architected',
    detail: 'Kafka Saga & JWT Auth',
  },
  {
    icon: FiActivity,
    value: 'FinTech',
    label: 'Production Monitoring',
    detail: 'WebFlux, R2DBC & JVM',
  },
  {
    icon: FiServer,
    value: '1,100+',
    label: 'Developer Community',
    detail: 'Open-Source FlowForge',
  },
]

export default function Hero({ data, onCopy }) {
  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col justify-center px-6 lg:px-8 pt-24 pb-16 overflow-hidden"
    >
      {/* Subtle Engineering Grid + Radial Mask */}
      <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_75%_60%_at_50%_40%,#000_45%,transparent_100%)] pointer-events-none" />

      {/* Ambient Animated Glows */}
      <motion.div
        animate={{
          x: [0, 30, -10, 0],
          y: [0, -24, 14, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 left-1/4 w-[28rem] h-[28rem] bg-sky-500/10 rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div
        animate={{
          x: [0, -28, 16, 0],
          y: [0, 22, -18, 0],
          scale: [1, 0.95, 1.07, 1],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-1/4 right-1/5 w-[24rem] h-[24rem] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none"
      />

      <div className="max-w-5xl w-full mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-14">
          {/* Profile Image Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="shrink-0"
          >
            <motion.div
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
              className="relative group"
            >
              <motion.div
                animate={{ opacity: [0.45, 0.8, 0.45], scale: [1, 1.03, 1] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -inset-1.5 rounded-3xl bg-gradient-to-br from-sky-500/35 via-blue-500/15 to-indigo-500/35 blur-lg group-hover:opacity-100"
              />
              <div className="relative w-44 h-44 md:w-56 md:h-56 rounded-2xl overflow-hidden border border-zinc-700/80 group-hover:border-sky-400/50 bg-zinc-900 shadow-2xl transition-colors duration-300">
                <img
                  src="/images/profile.jpg?v=2"
                  alt={data.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                {data.location && (
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center gap-1.5 text-[11px] font-mono text-zinc-200">
                    <FiMapPin size={12} className="text-sky-400 shrink-0" />
                    <span className="truncate">{data.location}</span>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>

          {/* Hero Content */}
          <div className="text-center md:text-left flex-1">
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-5"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Available for Backend Engineering Roles
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-3 bg-gradient-to-r from-white via-zinc-100 to-sky-300 bg-clip-text text-transparent"
            >
              {data.name}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg sm:text-xl md:text-2xl font-medium text-sky-400 font-mono mb-5 min-h-[2rem]"
            >
              <TypeAnimation
                sequence={[
                  data.title || 'Java Backend Engineer',
                  2600,
                  'Distributed Systems Architect',
                  2200,
                  'Spring Boot & Kafka Specialist',
                  2200,
                ]}
                wrapper="span"
                speed={52}
                repeat={Infinity}
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.26 }}
              className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-8 max-w-2xl mx-auto md:mx-0"
            >
              {data.bio}
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32 }}
              className="flex flex-wrap items-center justify-center md:justify-start gap-3"
            >
              <motion.a
                href="#projects"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-zinc-950 text-sm font-semibold rounded-xl transition-colors shadow-lg shadow-sky-500/20 hover:shadow-sky-400/35"
              >
                Explore Projects
              </motion.a>

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onCopy(data.email, 'Email copied to clipboard')}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-zinc-200 text-sm font-medium rounded-xl transition-colors cursor-pointer"
                title={`Copy ${data.email}`}
              >
                <FiCopy size={15} className="text-sky-400" />
                <span>Copy Email</span>
              </motion.button>

              <div className="flex items-center gap-2 ml-1">
                {[
                  { icon: FiGithub, href: data.github, label: 'GitHub' },
                  { icon: FiLinkedin, href: data.linkedin, label: 'LinkedIn' },
                  { icon: FiMail, href: `mailto:${data.email}`, label: 'Send Email' },
                ].map((item) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-600 transition-colors"
                    aria-label={item.label}
                    title={item.label}
                  >
                    <item.icon size={17} />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Engineering Highlights Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.42, duration: 0.5 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-14 pt-10 border-t border-zinc-800/70"
        >
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 + idx * 0.08, duration: 0.4 }}
                whileHover={{ y: -3 }}
                className="group flex items-center gap-4 p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/70 hover:border-sky-500/30 hover:bg-zinc-900/70 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 group-hover:border-sky-400/40 flex items-center justify-center text-sky-400 shrink-0 transition-transform duration-300 group-hover:scale-110">
                  <Icon size={18} />
                </div>
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-bold text-white font-mono">
                      {item.value}
                    </span>
                    <span className="text-xs font-medium text-zinc-300">
                      {item.label}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500 mt-0.5">{item.detail}</p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#skills"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7, y: [0, 6, 0] }}
        transition={{ opacity: { delay: 0.9 }, y: { duration: 2.2, repeat: Infinity } }}
        className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
        aria-label="Scroll to skills"
      >
        <FiArrowDown size={18} />
      </motion.a>
    </section>
  )
}
