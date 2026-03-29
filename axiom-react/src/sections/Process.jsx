import { motion } from 'framer-motion'
import styles from './Process.module.css'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } },
}

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
}

const steps = [
  {
    num: '01',
    title: 'Discovery & Architecture',
    time: '2 Weeks',
    desc: 'We map your business logic, data flows, and competitive landscape before a single line of code is written. Strategy first, always.',
  },
  {
    num: '02',
    title: 'Build & Integrate',
    time: '4–12 Weeks',
    desc: 'Rapid development with weekly demos. We integrate with your existing stack — no rip-and-replace required. Ship fast, ship right.',
  },
  {
    num: '03',
    title: 'Launch & Optimize',
    time: 'Ongoing',
    desc: 'We don\'t disappear after launch. Monthly model retraining, performance monitoring, and iterative improvements compound over time.',
  },
]

export default function Process() {
  return (
    <section id="process" className={styles.process}>
      <div className="container">
        <motion.div
          className={styles.header}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.p variants={fadeUp} className="section-eyebrow">How It Works</motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            How We <span className="gradient-text">Operate</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="section-sub">
            A process engineered for speed, precision, and compounding results.
          </motion.p>
        </motion.div>

        <div className={styles.timeline}>
          {/* Animated connecting line */}
          <motion.div
            className={styles.line}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
          />

          {steps.map((step, i) => {
            const isEven = i % 2 === 1
            return (
              <motion.div
                key={step.num}
                className={styles.step}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                transition={{ delay: i * 0.15 }}
              >
                {/* Left content area */}
                <div className={isEven ? styles.contentRight : styles.contentLeft}>
                  {isEven ? null : (
                    <StepContent step={step} align="right" />
                  )}
                </div>

                {/* Center dot */}
                <div className={styles.center}>
                  <div className={styles.dot} />
                </div>

                {/* Right content area */}
                <div className={isEven ? styles.contentLeft : styles.contentRight}>
                  {isEven ? (
                    <StepContent step={step} align="left" />
                  ) : null}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function StepContent({ step, align }) {
  return (
    <div className={align === 'right' ? styles.contentInnerRight : styles.contentInnerLeft}>
      <span className={`gradient-text ${styles.stepNum}`}>{step.num}</span>
      <span className={styles.timeBadge}>{step.time}</span>
      <h3 className={styles.stepTitle}>{step.title}</h3>
      <p className={styles.stepDesc}>{step.desc}</p>
    </div>
  )
}
