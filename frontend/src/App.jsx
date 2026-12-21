import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence, MotionConfig } from 'framer-motion'
import { FiCheck, FiArrowUp } from 'react-icons/fi'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import CommandPalette from './components/CommandPalette'

const PORTFOLIO_DATA = {
  name: 'Arshia Ghandi',
  title: 'Java Backend Engineer',
  bio: 'Java Backend Engineer with 1 year of experience in the financial sector and multiple production-ready open-source projects. Built a distributed backend spanning 12 independently deployable microservices, orchestrated through Apache Kafka and the Saga pattern. Hands-on with Spring Boot, Spring WebFlux, R2DBC, PostgreSQL, Redis, and Docker.',
  email: 'arshiaghandi19@gmail.com',
  phone: '+98 996 589 8623',
  location: 'Tehran, Iran',
  linkedin: 'https://linkedin.com/in/arshiya-ghandi',
  github: 'https://github.com/arshiyaghandi',
  skills: [
    { name: 'Java 21', category: 'language' },
    { name: 'Spring Boot', category: 'framework' },
    { name: 'WebFlux', category: 'framework' },
    { name: 'R2DBC', category: 'framework' },
    { name: 'PostgreSQL', category: 'database' },
    { name: 'Redis', category: 'database' },
    { name: 'Apache Kafka', category: 'messaging' },
    { name: 'Microservices', category: 'architecture' },
    { name: 'Docker', category: 'devops' },
    { name: 'Saga Pattern', category: 'architecture' },
    { name: 'Clean Architecture', category: 'architecture' },
    { name: 'Git', category: 'devops' },
    { name: 'REST API', category: 'framework' },
    { name: 'JUnit', category: 'testing' },
  ],
  experiences: [
    {
      title: 'Java Backend Developer & Monitoring Expert',
      company: 'Tejarat Bank Brokerage Co.',
      location: 'Tehran, Iran',
      date: 'Jul 2025 – Jun 2026',
      description: [
        'Ensured uptime of mission-critical trading systems by monitoring JVM metrics and triaging production incidents, reducing mean time to recovery during live failures.',
        'Diagnosed performance bottlenecks across a reactive codebase (Spring WebFlux, R2DBC) and owned the Maven build pipeline, coordinating artifact releases with the DevOps team.',
      ],
    },
  ],
  projects: [
    {
      title: 'NexusCommerce',
      subtitle: 'Distributed E-Commerce Backend',
      tech: ['Java 21', 'Spring Boot', 'Kafka', 'PostgreSQL', 'Redis', 'Docker'],
      description:
        'Designed a 12-service microservices backend with centralized JWT auth. Implemented a full order lifecycle via Saga Choreography over Kafka. Delivered real-time order status updates to clients via WebSocket.',
      url: 'https://github.com/arshiyaghandi',
    },
    {
      title: 'FlowForge',
      subtitle: 'Developer Operating System',
      tech: ['Java 21', 'Spring Boot 3.3', 'React 18', 'PostgreSQL'],
      description:
        'Architected backend using Clean Architecture with JWT auth, integrated GitHub GraphQL API. Released as an open-source Windows app, earning 1,100+ LinkedIn followers.',
      url: 'https://github.com/arshiyaghandi',
    },
    {
      title: 'CoreBank',
      subtitle: 'Core Banking System',
      tech: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
      description:
        'Built banking APIs with full @Transactional safety, optimistic locking, and database-level constraints to prevent double-spending under concurrent load.',
      url: 'https://github.com/arshiyaghandi',
    },
    {
      title: 'Vigora',
      subtitle: 'Sports Facility Booking Platform',
      tech: ['Java', 'Spring Boot', 'Kafka', 'PostgreSQL'],
      description:
        'Decomposed booking flow into independent microservices via Kafka topics; implemented time-slot conflict detection to prevent double-bookings.',
      url: 'https://github.com/arshiyaghandi',
    },
  ],
}

function App() {
  const data = PORTFOLIO_DATA
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((prev) => !prev)
      }
    }
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 500)
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const handleCopy = useCallback(async (text, message = 'Copied to clipboard') => {
    try {
      await navigator.clipboard.writeText(text)
      setToast(message)
      setTimeout(() => setToast(null), 2400)
    } catch {
      setToast('Could not copy to clipboard')
      setTimeout(() => setToast(null), 2400)
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-[#09090b] min-h-screen text-zinc-100">
        <Navbar onOpenCommandPalette={() => setPaletteOpen(true)} />

        <main>
          <Hero data={data} onCopy={handleCopy} />
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <Skills skills={data.skills} />
            <Experience experiences={data.experiences} />
            <Projects projects={data.projects} />
          </div>
        </main>

        <Footer data={data} onCopy={handleCopy} />

        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          data={data}
          onCopy={handleCopy}
        />

        {/* Back to Top Button */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              initial={{ opacity: 0, y: 16, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.9 }}
              whileHover={{ y: -3, scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="fixed bottom-6 right-6 z-40 w-10 h-10 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800 hover:border-sky-500/50 text-zinc-300 hover:text-white flex items-center justify-center shadow-xl backdrop-blur-md transition-colors cursor-pointer"
              aria-label="Back to top"
              title="Back to top"
            >
              <FiArrowUp size={17} />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Toast Notification */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-sm text-zinc-100 shadow-2xl"
              role="status"
              aria-live="polite"
            >
              <span className="w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
                <FiCheck size={12} />
              </span>
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}

export default App
