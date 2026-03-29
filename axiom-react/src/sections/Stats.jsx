import { motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import styles from './Stats.module.css'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } },
}

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
}

function CountUp({ target, suffix, duration = 2000 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return
    const start = Date.now()
    const timer = setInterval(() => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(parseFloat((target * eased).toFixed(1)))
      if (progress >= 1) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [isInView, target, duration])

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  )
}

const statsData = [
  { target: 500, suffix: '+', label: 'Projects Shipped' },
  { target: 2.4, suffix: 'B', label: 'Client Revenue Generated' },
  { target: 98, suffix: '%', label: 'Year-2 Client Retention' },
  { target: 12, suffix: '+', label: 'Countries Served' },
]

export default function Stats() {
  return (
    <section id="stats" className={`dot-grid ${styles.stats}`}>
      <div className="container">
        <motion.div
          className={styles.header}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.p variants={fadeUp} className="section-eyebrow">By The Numbers</motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            Proof Over <span className="gradient-text">Promise</span>
          </motion.h2>
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {statsData.map((s) => (
            <motion.div key={s.label} className={styles.statCard} variants={fadeUp}>
              <div className={`gradient-text ${styles.number}`}>
                <CountUp target={s.target} suffix={s.suffix} />
              </div>
              <p className={styles.label}>{s.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
