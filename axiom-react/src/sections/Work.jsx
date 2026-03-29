import { motion } from 'framer-motion'
import styles from './Work.module.css'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } },
}

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
}

const projects = [
  {
    name: 'PredictIQ',
    category: 'AI / Retail',
    tag: 'Demand Forecasting',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'AutomateOps',
    category: 'AI / Finance',
    tag: 'Process Automation',
    image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'NeuralCommerce',
    category: 'AI / E-Commerce',
    tag: 'Recommendation Engine',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'CognitiveCore',
    category: 'AI / Enterprise',
    tag: 'Decision Intelligence',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80',
  },
]

function ArrowIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  )
}

export default function Work() {
  return (
    <section id="work" className={styles.work}>
      <div className="container">
        <motion.div
          className={styles.header}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.p variants={fadeUp} className="section-eyebrow">Case Studies</motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            Selected <span className="gradient-text">Work</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="section-sub">
            Shipped systems. Measurable outcomes.
          </motion.p>
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {projects.map((p) => (
            <motion.div
              key={p.name}
              className={styles.card}
              variants={fadeUp}
              whileHover={{ scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            >
              <img src={p.image} alt={p.name} className={styles.cardImage} />
              <div className={styles.overlay} />
              <div className={styles.cardContent}>
                <span className={styles.cardTag}>{p.tag}</span>
                <div className={styles.cardName}>
                  {p.name}
                  <span className={styles.arrow}>
                    <ArrowIcon />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
