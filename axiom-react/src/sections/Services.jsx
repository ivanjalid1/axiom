import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import styles from './Services.module.css'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } },
}

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
}

const services = [
  {
    title: 'AI Software Engineering',
    description: 'Custom AI-powered applications built end-to-end, from architecture to deployment',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a8 8 0 0 1 8 8c0 3-1.5 5.5-4 7v1H8v-1c-2.5-1.5-4-4-4-7a8 8 0 0 1 8-8z" />
        <path d="M8 18h8" />
        <path d="M9 21h6" />
      </svg>
    ),
  },
  {
    title: 'Intelligent Automation',
    description: 'Eliminate manual processes with intelligent bots that learn, adapt, and never sleep',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12a8 8 0 0 1 14.93-3" />
        <path d="M20 12a8 8 0 0 1-14.93 3" />
        <path d="M20 4v5h-5" />
        <path d="M4 20v-5h5" />
      </svg>
    ),
  },
  {
    title: 'Predictive Analytics',
    description: 'Transform raw data into forward-looking competitive decisions with custom ML pipelines',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17l5-5 4 4 9-9" />
        <path d="M21 7h-6v6" />
      </svg>
    ),
  },
  {
    title: 'Neural Commerce',
    description: 'AI-driven pricing, recommendations, and conversion optimization at enterprise scale',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="3" r="2" />
        <circle cx="4" cy="20" r="2" />
        <circle cx="20" cy="20" r="2" />
        <path d="M12 5L4 18M12 5l8 13M6 18h12" />
      </svg>
    ),
  },
  {
    title: 'AI Infrastructure & MLOps',
    description: 'Scalable, production-ready AI deployment that handles enterprise load without compromise',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="8" width="20" height="8" rx="2" />
        <path d="M2 6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2" />
        <circle cx="6" cy="12" r="1" fill="#06b6d4" stroke="none" />
        <circle cx="6" cy="16" r="1" fill="#06b6d4" stroke="none" />
      </svg>
    ),
  },
  {
    title: 'Strategic AI Consulting',
    description: 'Executive-level AI roadmapping to make intelligence your permanent competitive moat',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2" />
      </svg>
    ),
  },
]

function ServiceCard({ icon, title, description }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 300, damping: 30 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 300, damping: 30 })

  const handleMouse = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - rect.left - rect.width / 2) / rect.width)
    y.set((e.clientY - rect.top - rect.height / 2) / rect.height)
  }

  return (
    <motion.div
      className={`glass-card ${styles.card}`}
      variants={fadeUp}
      onMouseMove={handleMouse}
      onMouseLeave={() => { x.set(0); y.set(0) }}
      whileHover={{ y: -4, boxShadow: '0 0 40px rgba(109,40,217,0.15)' }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
    >
      <div className={styles.iconWrap}>{icon}</div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDesc}>{description}</p>
      <a href="#" className={styles.cardLink}>Explore →</a>
    </motion.div>
  )
}

export default function Services() {
  return (
    <section id="solutions" className={styles.services}>
      <div className="container">
        <motion.div
          className={styles.header}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.p variants={fadeUp} className="section-eyebrow">What We Offer</motion.p>
          <motion.h2 variants={fadeUp} className={`section-title ${styles.title}`}>
            What We <span className="gradient-text">Build</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="section-sub">
            From concept to production — we deliver the full stack of AI capability.
          </motion.p>
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {services.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
