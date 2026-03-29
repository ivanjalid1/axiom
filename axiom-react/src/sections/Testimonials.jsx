import { motion } from 'framer-motion'
import styles from './Testimonials.module.css'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } },
}

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
}

function StarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#fbbf24" stroke="none">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
}

const testimonials = [
  {
    quote:
      'AXIOM didn\'t just build us a model — they rebuilt how we think about inventory. We reduced waste by 34% in Q1 alone.',
    name: 'Sarah Chen',
    title: 'CTO @ MeridianCorp',
    avatar:
      'https://ui-avatars.com/api/?name=Sarah+Chen&background=6d28d9&color=fff&rounded=true&size=48',
  },
  {
    quote:
      'Most vendors promise 90-day ROI. AXIOM delivered positive ROI in 47 days. The engineering quality is unlike anything we\'ve seen.',
    name: 'Marcus Rodriguez',
    title: 'VP Operations @ ApexGroup',
    avatar:
      'https://ui-avatars.com/api/?name=Marcus+Rodriguez&background=0891b2&color=fff&rounded=true&size=48',
  },
  {
    quote:
      'They treat your business like their own. The strategic layer on top of the technical work is what separates them completely from every agency we\'ve tried.',
    name: 'Lisa Tanaka',
    title: 'CEO @ StellarTech',
    avatar:
      'https://ui-avatars.com/api/?name=Lisa+Tanaka&background=6d28d9&color=fff&rounded=true&size=48',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className={styles.testimonials}>
      <div className="container">
        <motion.div
          className={styles.header}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.p variants={fadeUp} className="section-eyebrow">Social Proof</motion.p>
          <motion.h2 variants={fadeUp} className="section-title">
            What Our <span className="gradient-text">Clients</span> Say
          </motion.h2>
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              className={`glass-card ${styles.card}`}
              variants={fadeUp}
            >
              <div className={styles.stars}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>
              <p className={styles.quote}>{t.quote}</p>
              <div className={styles.author}>
                <img src={t.avatar} alt={t.name} className={styles.avatar} />
                <div className={styles.authorInfo}>
                  <span className={styles.authorName}>{t.name}</span>
                  <span className={styles.authorTitle}>{t.title}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
