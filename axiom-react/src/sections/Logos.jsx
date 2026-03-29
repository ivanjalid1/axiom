import styles from './Logos.module.css'

const companies = ['APEXCORP', 'STELLAR', 'MERIDIAN', 'PINNACLE', 'QUANTUMTECH', 'NEXUS']

export default function Logos() {
  return (
    <section id="logos" className={styles.logos}>
      <div className="container">
        <p className={styles.label}>Trusted by forward-thinking companies</p>
      </div>
      <div className={styles.marqueeWrapper}>
        <div className={styles.marqueeTrack}>
          {[...companies, ...companies].map((name, i) => (
            <span key={i} className={styles.company}>
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
