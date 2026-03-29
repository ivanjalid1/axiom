import { motion } from 'framer-motion'
import styles from './About.module.css'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } },
}

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
}

const slideInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] } },
}

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <div className={styles.grid}>
          {/* Left column */}
          <motion.div
            className={styles.left}
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            <motion.p variants={fadeUp} className="section-eyebrow">Our Philosophy</motion.p>
            <motion.h2 variants={fadeUp} className={styles.h2}>
              Most agencies give you a chatbot. We give you{' '}
              <span className="gradient-text">infrastructure</span>.
            </motion.h2>
            <motion.p variants={fadeUp} className={styles.p}>
              We&apos;re not a prompt shop. We embed with your team, learn your domain, and build
              systems that compound — where every deployment makes the next one smarter.
            </motion.p>
            <motion.p variants={fadeUp} className={styles.p}>
              Our engineers come from FAANG, our strategists from management consulting. The
              intersection is rare. The results are measurable.
            </motion.p>
            <motion.div variants={fadeUp} className={styles.callout}>
              <span className={`gradient-text ${styles.calloutNumber}`}>340%</span>
              <span className={styles.calloutLabel}>Average client ROI in Year 1</span>
            </motion.div>
            <motion.div variants={fadeUp}>
              <button className="btn-ghost">Our Approach →</button>
            </motion.div>
          </motion.div>

          {/* Right column — image */}
          <motion.div
            className={styles.imageWrapper}
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            <img
              src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80"
              alt="AI visualization"
              className={styles.image}
            />
            <div className={styles.imageOverlay} />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
