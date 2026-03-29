import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import styles from './Hero.module.css'

function TiltCard({ children }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 })

  const handleMouse = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - rect.left - rect.width / 2) / rect.width)
    y.set((e.clientY - rect.top - rect.height / 2) / rect.height)
  }

  return (
    <motion.div
      onMouseMove={handleMouse}
      onMouseLeave={() => { x.set(0); y.set(0) }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 1000 }}
    >
      {children}
    </motion.div>
  )
}

const stats = [
  { number: '500+', label: 'Projects Shipped' },
  { number: '$2.4B', label: 'Revenue Generated' },
  { number: '98%', label: 'Retention Rate' },
]

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.scanlines} />
      <div className="container">
        <TiltCard>
          <div className={styles.content}>
            {/* Badge */}
            <motion.div
              className={styles.badge}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
            >
              Enterprise AI Solutions
            </motion.div>

            {/* H1 */}
            <motion.h1
              className={styles.h1}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
            >
              We Build{' '}
              <span className="glitch-text gradient-text" data-text="Intelligence">
                Intelligence
              </span>{' '}
              That Scales.
            </motion.h1>

            {/* Subtext */}
            <motion.p
              className={styles.sub}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7, ease: [0.4, 0, 0.2, 1] }}
            >
              Full-stack AI agencies don&apos;t exist — until now. We ship production-grade AI
              systems that generate compounding returns for the companies bold enough to lead.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className={styles.ctas}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.9, ease: [0.4, 0, 0.2, 1] }}
            >
              <button className="btn-primary">Start a Project</button>
              <button className="btn-ghost">See Our Work →</button>
            </motion.div>

            {/* Stats row */}
            <motion.div
              className={styles.statsRow}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.1, ease: [0.4, 0, 0.2, 1] }}
            >
              {stats.map((s, i) => (
                <div key={s.label} className={styles.statItem}>
                  <div className={styles.stat}>
                    <span className={`gradient-text ${styles.statNumber}`}>{s.number}</span>
                    <span className={styles.statLabel}>{s.label}</span>
                  </div>
                  {i < stats.length - 1 && <div className={styles.statDivider} />}
                </div>
              ))}
            </motion.div>
          </div>
        </TiltCard>
      </div>
    </section>
  )
}
