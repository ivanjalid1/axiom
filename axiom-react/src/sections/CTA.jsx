import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import styles from './CTA.module.css'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } },
}

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
}

function useParticles(count) {
  return useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: 2 + Math.random() * 4,
      delay: `${(Math.random() * 8).toFixed(2)}s`,
      duration: `${(6 + Math.random() * 6).toFixed(2)}s`,
    }))
  }, [count])
}

export default function CTA() {
  const [email, setEmail] = useState('')
  const particles = useParticles(20)

  function handleSubmit(e) {
    e.preventDefault()
    setEmail('')
  }

  return (
    <section
      id="contact"
      className={styles.cta}
      style={{
        background:
          'radial-gradient(ellipse 80% 80% at 50% 50%, rgba(109,40,217,0.2) 0%, var(--bg) 70%)',
      }}
    >
      {/* Floating particles */}
      <div className={styles.particles} aria-hidden="true">
        {particles.map((p) => (
          <div
            key={p.id}
            className={styles.particle}
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              '--dur': p.duration,
              '--delay': p.delay,
            }}
          />
        ))}
      </div>

      <div className="container">
        <motion.div
          className={styles.inner}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.p variants={fadeUp} className="section-eyebrow">
            Start Building
          </motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            Ready to <span className="gradient-text">Build</span> What&apos;s Next?
          </motion.h2>
          <motion.p variants={fadeUp} className="section-sub">
            We take on 4 new clients per quarter. Spots are filled through referral and
            application.
          </motion.p>

          <motion.form
            variants={fadeUp}
            className={styles.formRow}
            onSubmit={handleSubmit}
          >
            <input
              type="email"
              className={styles.emailInput}
              placeholder="your@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              aria-label="Email address"
            />
            <button type="submit" className={`btn-primary ${styles.submitBtn}`}>
              Get a Demo →
            </button>
          </motion.form>

          <motion.p variants={fadeUp} className={styles.trustNote}>
            No commitment. Response within 24 hours.
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
