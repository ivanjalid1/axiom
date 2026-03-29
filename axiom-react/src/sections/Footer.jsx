import styles from './Footer.module.css'

const linkColumns = [
  {
    title: 'Solutions',
    links: ['AI Engineering', 'Automation', 'Analytics', 'Infrastructure'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Careers', 'Partners', 'Press'],
  },
  {
    title: 'Resources',
    links: ['Blog', 'Case Studies', 'API Reference', 'Documentation'],
  },
  {
    title: 'Legal',
    links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
  },
]

function HexLogo() {
  return (
    <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
      <polygon
        points="20,2 36,11 36,29 20,38 4,29 4,11"
        stroke="url(#hexGrad)"
        strokeWidth="2"
        fill="rgba(109,40,217,0.15)"
      />
      <defs>
        <linearGradient id="hexGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#06b6d4" />
        </linearGradient>
      </defs>
      <text
        x="20"
        y="25"
        textAnchor="middle"
        fill="url(#hexGrad)"
        fontSize="10"
        fontFamily="Orbitron, sans-serif"
        fontWeight="700"
      >
        AX
      </text>
    </svg>
  )
}

function TwitterIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer id="footer" className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          {/* Logo column */}
          <div className={styles.logoCol}>
            <div className={styles.logoMark}>
              <HexLogo />
              <span className={styles.logoText}>AXIOM AI</span>
            </div>
            <p className={styles.tagline}>Engineered for what&apos;s next.</p>
          </div>

          {/* Link columns */}
          {linkColumns.map((col) => (
            <div key={col.title} className={styles.col}>
              <p className={styles.colTitle}>{col.title}</p>
              <ul className={styles.linkList}>
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className={styles.link}>{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>
            &copy; 2025 AXIOM AI. All rights reserved.
          </p>
          <div className={styles.socials}>
            <a href="#" className={styles.socialBtn} aria-label="Twitter">
              <TwitterIcon />
            </a>
            <a href="#" className={styles.socialBtn} aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            <a href="#" className={styles.socialBtn} aria-label="GitHub">
              <GitHubIcon />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
