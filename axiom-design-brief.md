# AXIOM AI — Design Brief & Build Prompt

> Copy this entire document and paste it to any AI. It contains everything needed to recreate this page with full fidelity in React (or any framework).

---

## Project Overview

Build a **premium B2B landing page** for an AI software agency called **AXIOM AI**. The page must feel like a top-tier tech company (think Anthropic, Runway ML, or Midjourney — but darker, more cyberpunk, and enterprise-focused). The goal is to **convert business leads** through visual impact, trust signals, and a clear value proposition.

**Target audience:** CTOs, VPs of Engineering, and C-suite decision makers at mid-to-large companies.
**Primary goal:** Generate demo/sales calls.
**Tone:** Authoritative, intelligent, slightly intimidating. "We are elite."

---

## Tech Stack

```
React (latest)
Three.js — 3D scene
@react-three/fiber — React renderer for Three.js
@react-three/drei — helpers (Stars, OrbitControls, etc.)
@react-three/postprocessing — bloom/glow effects
react-spring or framer-motion — UI animations
gsap + @gsap/react — scroll animations (ScrollTrigger)
lenis — smooth scroll
```

> All packages available on npm. Use Vite or Next.js as the framework.

---

## Visual Identity

### Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| `--bg` | `#030614` | Page background (deep space black) |
| `--bg2` | `#060d22` | Section backgrounds |
| `--bg3` | `#0c1435` | Card backgrounds |
| `--violet` | `#6d28d9` | Primary brand color |
| `--violet-bright` | `#8b5cf6` | Highlights, borders on hover |
| `--violet-glow` | `#a78bfa` | Glow effects, gradient text |
| `--cyan` | `#0891b2` | Secondary accent |
| `--cyan-bright` | `#06b6d4` | Active states, icons |
| `--cyan-glow` | `#22d3ee` | Glow effects, wireframe edges |
| `--text` | `#e2e8f0` | Body text |
| `--text-muted` | `#94a3b8` | Secondary text, captions |
| `--border` | `rgba(139,92,246,0.18)` | Card borders resting |
| `--border-bright` | `rgba(139,92,246,0.45)` | Card borders on hover |

**Gradient text** (used on hero headline and section titles):
```css
background: linear-gradient(135deg, #a78bfa 0%, #22d3ee 100%);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
```

**Gradient buttons:**
```css
background: linear-gradient(135deg, #6d28d9, #0891b2);
```

### Typography

| Role | Font | Weight | Usage |
|------|------|--------|-------|
| Display/H1 | `Orbitron` | 800–900 | Hero title |
| Headings H2–H3 | `Orbitron` | 600–700 | Section titles |
| Subheadings | `Syne` | 600 | Card titles, labels |
| Numbers/Data | `JetBrains Mono` | 500–700 | Stats, prices, code |
| Body | `DM Sans` | 400–500 | Paragraphs, descriptions |

**Type scale:**
```
Hero H1:    clamp(3rem, 6vw, 5.5rem)
Section H2: clamp(2rem, 4vw, 3.5rem)
Card H3:    clamp(1.1rem, 2vw, 1.4rem)
Body:       clamp(0.95rem, 1.2vw, 1.05rem)
Stats:      clamp(3rem, 6vw, 5rem)  ← JetBrains Mono
```

---

## The 3D Scene

This is the most important visual element. It lives as a **fixed background** that covers the entire viewport and sits behind all page content.

### Setup

```
Scene background: transparent (page bg shows through)
Renderer: antialias: true, alpha: true, toneMapping: ACESFilmic
Camera: PerspectiveCamera, fov 60, position z=8
Post-processing: EffectComposer → RenderPass → UnrealBloomPass → OutputPass
```

### Bloom Settings (critical for the neon look)
```
strength:  1.5
radius:    0.5
threshold: 0.15
```
> The bloom is what makes the wireframes look like they're actually glowing. Don't reduce it.

### Objects in the scene

**1. Starfield**
- 5,000 random points spread across a 2000-unit cube
- White color, size 0.7, sizeAttenuation true
- Rotates slowly on Y axis: `rotation.y = elapsed * 0.005`

**2. Central Icosahedron (main hero object)**
- `IcosahedronGeometry(2, 3)` — detail 3 for smoothness
- Solid material: `MeshPhongMaterial`, color `#0a0a2e`, emissive `#1a0a3a`
- Rotates: `x += 0.001`, `y += 0.0015`

**3. Violet Wireframe Overlay** (on same geometry)
- `IcosahedronGeometry(2.02, 1)` — detail 1 (fewer edges = cleaner glow)
- `MeshBasicMaterial`, color `#8b5cf6`, wireframe true, opacity 0.7
- Rotates OPPOSITE direction from solid: `x -= 0.0008`, `y += 0.0012`

**4. Cyan Wireframe Overlay** (second layer)
- `IcosahedronGeometry(2.05, 2)` — detail 2
- `MeshBasicMaterial`, color `#22d3ee`, wireframe true, opacity 0.35
- Rotates: `x += 0.0006`, `y -= 0.001`

**5. Inner Pulsing Sphere**
- `SphereGeometry(1.2, 32, 32)`
- `MeshBasicMaterial`, color `#7c3aed`, transparent, opacity pulses between 0.1–0.25
- `opacity = 0.175 + Math.sin(elapsed * 1.5) * 0.075`

**6. Five Orbiting Satellites**

| Shape | Geometry | Orbit Radius | Speed | Color |
|-------|----------|-------------|-------|-------|
| Octahedron | `OctahedronGeometry(0.4)` | 4.0 | +0.3 rad/s | `#22d3ee` |
| Tetrahedron | `TetrahedronGeometry(0.35)` | 3.5 | -0.4 rad/s | `#a78bfa` |
| Icosahedron | `IcosahedronGeometry(0.3, 0)` | 5.0 | +0.2 rad/s | `#22d3ee` |
| Box | `BoxGeometry(0.4,0.4,0.4)` | 3.0 | -0.5 rad/s | `#c084fc` |
| Torus | `TorusGeometry(0.3, 0.1, 8, 6)` | 4.5 | +0.35 rad/s | `#06b6d4` |

All satellites: `MeshBasicMaterial`, wireframe true. Each self-rotates: `rotation.x += 0.01`, `rotation.y += 0.015`. Orbit formula:
```js
mesh.position.x = Math.cos(angle) * orbitRadius
mesh.position.z = Math.sin(angle) * orbitRadius
mesh.position.y = baseY + Math.sin(elapsed + startAngle) * 0.3
```

**7. Two Outer Torus Rings**
- Ring 1: `TorusGeometry(4.5, 0.015, 2, 80)`, color `#22d3ee`, rotates +0.002/frame on Y
- Ring 2: `TorusGeometry(5.5, 0.01, 2, 80)`, color `#8b5cf6`, rotates -0.001/frame on X
- Both: `MeshBasicMaterial`, wireframe false (it's already thin)

**8. Lighting**
```js
AmbientLight(0x0a0a2e, 2)
PointLight(0xa855f7, 3, 20) at position (-5, 5, 5)
PointLight(0x06b6d4, 3, 20) at position (5, -5, -5)
```

### Mouse Parallax
```js
// On mousemove: track normalized mouse position (-1 to 1)
mouseTarget.x = (event.clientX / window.innerWidth - 0.5) * 2
mouseTarget.y = -(event.clientY / window.innerHeight - 0.5) * 2

// In animation loop: smooth lerp
camera.position.x += (mouseTarget.x * 1.5 - camera.position.x) * 0.04
camera.position.y += (mouseTarget.y * 1.0 - camera.position.y) * 0.04
camera.lookAt(0, 0, 0)
```

### Scroll Behavior
As the user scrolls past the hero, the camera pulls back and the canvas fades:
```js
// targetZ starts at 8, lerps toward 20 as scroll increases
const scrollProgress = Math.min(window.scrollY / heroHeight, 1)
targetCameraZ = 8 + scrollProgress * 12
canvasOpacity = 1 - scrollProgress * 0.7  // min opacity: 0.3

// In animation loop
camera.position.z += (targetCameraZ - camera.position.z) * 0.05
```

---

## Page Sections

### 1. Navigation

```
Layout: fixed top, full width
Background: transparent → frosted glass (backdrop-filter blur 16px + dark bg) on scroll
Height: 72px
```

**Left:** Hexagon SVG icon + "AXIOM AI" in Orbitron
**Center:** Links — Solutions / Work / Process / Contact
**Right:** "Contact Sales" button (violet gradient border, pill shape)

On scroll past 80px: add class that makes background `rgba(3,6,20,0.95)` with `backdrop-filter: blur(16px)`.

---

### 2. Hero Section

```
Height: 100vh
Background: transparent (3D scene shows through)
Overlay: subtle scanline effect using CSS repeating-linear-gradient
```

**Content (centered left, z-index above canvas):**

```
[Badge]    "Enterprise AI Solutions"  ← small pill, violet border, Syne font
[H1]       "We Build Intelligence
            That Scales."

            → "Intelligence" should use gradient text (violet → cyan)

[Sub]      "Full-stack AI agencies don't exist — until now. We ship
            production-grade AI systems that generate compounding returns."

[CTAs]     [Start a Project ▶]   [See Our Work →]
            ↑ filled gradient        ↑ ghost/outline

[Stats]    500+ Projects  |  $2.4B Revenue  |  98% Retention
           (small row, separated by | dividers, JetBrains Mono for numbers)
```

**Entrance animation** (GSAP, triggered on mount, staggered):
```
badge      → fadeUp, delay 0.2s
h1         → fadeUp, delay 0.4s
sub        → fadeUp, delay 0.6s
ctas       → fadeUp, delay 0.8s
stats      → fadeUp, delay 1.0s
```
`fadeUp` = `{ opacity: 0, y: 30 }` → `{ opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }`

---

### 3. Logo Bar

```
Background: var(--bg2)
Padding: 48px 0
Border-top + border-bottom: 1px solid rgba(255,255,255,0.06)
```

**Content:**
```
"Trusted by forward-thinking companies" (small label, centered, muted)

[APEXCORP]  [STELLAR]  [MERIDIAN]  [PINNACLE]  [QUANTUMTECH]  [NEXUS]
← all in Orbitron, different opacities (0.3–0.6), spaced evenly
```

On scroll into view: GSAP stagger fade-in from opacity 0, left-to-right.

---

### 4. Services Section

```
Background: var(--bg)
Heading: "What We Build"  ← gradient text on "Build"
Sub: "Six disciplines. One unified intelligence."
Grid: 3 columns on desktop, 2 on tablet, 1 on mobile
```

**6 Service Cards:**

| # | Title | Description | Icon |
|---|-------|-------------|------|
| 1 | AI Software Engineering | Custom AI-powered applications built end-to-end, from architecture to deployment | Brain/neural SVG |
| 2 | Intelligent Automation | Eliminate manual processes with bots that learn, adapt, and never sleep | Circular arrows SVG |
| 3 | Predictive Analytics | Transform raw data into forward-looking decisions with custom ML pipelines | Chart/trend SVG |
| 4 | Neural Commerce | AI-driven pricing, recommendations, and conversion optimization | Grid/network SVG |
| 5 | AI Infrastructure & MLOps | Scalable, production-ready AI deployment that handles enterprise load | Server/cloud SVG |
| 6 | Strategic AI Consulting | Executive-level roadmapping to make AI your competitive moat | Target/strategy SVG |

**Card styling:**
```css
background: rgba(12, 20, 53, 0.80)
backdrop-filter: blur(12px)
border: 1px solid rgba(139, 92, 246, 0.18)
border-radius: 16px
padding: 32px
```

**Card hover state:**
```css
border-color: rgba(139, 92, 246, 0.50)
box-shadow: 0 0 40px rgba(109, 40, 217, 0.15), 0 20px 60px rgba(0,0,0,0.4)
transform: translateY(-4px)
```

**3D Tilt Effect on hover (JavaScript):**
```js
card.addEventListener('mousemove', (e) => {
  const rect = card.getBoundingClientRect()
  const x = (e.clientX - rect.left - rect.width / 2) / rect.width
  const y = (e.clientY - rect.top - rect.height / 2) / rect.height
  card.style.transform = `
    perspective(1000px)
    rotateX(${-y * 12}deg)
    rotateY(${x * 12}deg)
    translateY(-4px)
    scale(1.02)
  `
})
card.addEventListener('mouseleave', () => {
  card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)'
})
```

**Icon style:** 28×28px, stroke-based SVG, color `var(--cyan-bright)`, no fill. Wrapped in a 52×52 rounded container with `background: rgba(6,182,212,0.1)` and `border: 1px solid rgba(6,182,212,0.2)`.

**Card entrance animation:** GSAP ScrollTrigger, stagger 0.1s, fadeUp each card when section enters viewport.

---

### 5. Stats Section

```
Background: var(--bg2)
Layout: 4 equal columns, centered
Subtle dot-grid background pattern (CSS radial-gradient dots)
```

| Number | Label |
|--------|-------|
| `500+` | Projects Shipped |
| `$2.4B` | Client Revenue Generated |
| `98%` | Year-2 Client Retention |
| `12` | Countries Served |

**Number styling:**
- Font: JetBrains Mono, 800 weight, `clamp(3rem, 6vw, 5rem)`
- Color: gradient text (violet-glow → cyan-glow)
- Label: DM Sans, muted color, 0.9rem

**Count-up animation:** When section enters viewport (GSAP ScrollTrigger), animate from 0 to target over 2 seconds with `ease: "power2.out"`. Parse the number part only (strip $, +, %).

---

### 6. About / Vision Section

```
Background: var(--bg)
Layout: 2 columns, 50/50, gap 80px
Aligned: vertically centered
```

**Left column (text):**
```
[Eyebrow]  "Our Philosophy"  ← small, cyan, Syne

[H2]       "Most agencies give you a chatbot.
            We give you infrastructure."

[Body]     Two paragraphs explaining the agency's approach.
           Focus on: systems thinking, production-grade AI,
           long-term partnership, measurable ROI.

[Stat]     "Average client ROI: 340% in Year 1"
           ← displayed as a highlighted callout box

[CTA]      "Our Approach →"  ← ghost link with underline animation
```

**Right column (image):**
```
Image URL: https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80
Overlay: linear-gradient from transparent → rgba(3,6,20,0.6) on the dark side
Border: 1px solid rgba(139,92,246,0.25)
Border-radius: 16px
Box-shadow: 0 0 60px rgba(109,40,217,0.2)
```

---

### 7. Process Section

```
Background: var(--bg2)
Heading: "How We Operate"
Sub: "A process engineered for speed and precision."
Layout: vertical timeline, centered
```

**3 Steps:**

```
01 — Discovery & Architecture      [2 weeks]
     We map your business logic, data flows, and competitive
     landscape before a single line of code is written.

02 — Build & Integrate             [4–12 weeks]
     Rapid development with weekly demos. We integrate with
     your existing stack — no rip-and-replace required.

03 — Launch, Measure & Optimize    [Ongoing]
     We don't disappear after launch. Monthly model retraining,
     performance monitoring, and iterative improvements.
```

**Visual design:**
- Large step numbers: Orbitron 900 weight, `clamp(4rem, 8vw, 7rem)`, gradient text, positioned as oversized background element
- Connecting vertical line: `2px` wide, gradient from violet → cyan, animated height on scroll (GSAP ScrollTrigger scrub)
- Each step has a glowing dot on the timeline

---

### 8. Work / Portfolio Section

```
Background: var(--bg)
Heading: "Selected Work"
Sub: "Shipped systems. Real outcomes."
Grid: 2×2 on desktop, 1 column on mobile
```

**4 Project Cards:**

| Project | Category | Image URL |
|---------|----------|-----------|
| PredictIQ | Retail Demand Forecasting AI | `https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80` |
| AutomateOps | Financial Process Automation | `https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=800&q=80` |
| NeuralCommerce | AI Recommendation Engine | `https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80` |
| CognitiveCore | Enterprise Decision Intelligence | `https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80` |

**Card design:**
- Image fills the card (aspect ratio 4/3)
- Gradient overlay: `linear-gradient(to top, rgba(3,6,20,0.95) 0%, rgba(3,6,20,0.3) 60%, transparent 100%)`
- Project name at bottom-left (Orbitron 600, white)
- Category tag (small, cyan, Syne)
- On hover: scale 1.04, overlay darkens, arrow icon reveals
- Border-radius: 14px, overflow hidden

---

### 9. Testimonials Section

```
Background: var(--bg2)
Heading: "What Our Clients Say"
Grid: 3 columns on desktop, 1 on mobile
```

**3 Testimonials:**

**#1**
> "AXIOM didn't just build us a model — they rebuilt how we think about inventory. We reduced waste by 34% in Q1 alone."
— Sarah Chen, CTO @ MeridianCorp
Avatar: `https://ui-avatars.com/api/?name=Sarah+Chen&background=6d28d9&color=fff&rounded=true&size=48`

**#2**
> "Most vendors promise 90-day ROI. AXIOM delivered positive ROI in 47 days. The engineering quality is unlike anything we've seen."
— Marcus Rodriguez, VP Operations @ ApexGroup
Avatar: `https://ui-avatars.com/api/?name=Marcus+Rodriguez&background=0891b2&color=fff&rounded=true&size=48`

**#3**
> "They treat your business like their own. The strategic layer on top of the technical work is what separates them completely."
— Lisa Tanaka, CEO @ StellarTech
Avatar: `https://ui-avatars.com/api/?name=Lisa+Tanaka&background=6d28d9&color=fff&rounded=true&size=48`

**Card styling:** Same glassmorphism as service cards. Include 5 filled star SVGs (gold `#fbbf24`). Quote in italic DM Sans. Author row: avatar + name (Syne 600) + title/company (muted, small).

---

### 10. CTA Section

```
Background: radial-gradient(ellipse at 50% 50%, rgba(109,40,217,0.25) 0%, var(--bg) 70%)
Additional: subtle animated floating particles (20–30 small dots, CSS keyframe animation, drift upward)
Centered layout
```

**Content:**
```
[H2]   "Ready to Build What's Next?"
[Sub]  "We take on 4 new clients per quarter.
        Spots are limited and filled through referral."

[Form Row]   [Email address input]  [Get a Demo →]
             ← side by side, max-width 480px

[Trust]  "No commitment. Response within 24 hours."
         ← small muted text below the form
```

**Input styling:**
- Dark bg, violet border, glow on focus
- Same height as button (48px)
- Placeholder: "your@company.com"

---

### 11. Footer

```
Background: #020510 (darker than bg)
Top border: 1px solid rgba(255,255,255,0.06)
Padding: 80px 0 40px
```

**Layout:**
```
[Row 1]
Left: Logo + tagline ("Engineered for what's next.")
Right: 4 columns of links

  Solutions          Company           Resources          Legal
  AI Engineering     About Us          Blog               Privacy Policy
  Automation         Careers           Case Studies       Terms of Service
  Analytics          Partners          Documentation      Cookie Policy
  Infrastructure     Press             API Reference

[Row 2]  ← bottom bar
Left: © 2025 AXIOM AI. All rights reserved.
Right: Social icons (X/Twitter, LinkedIn, GitHub) — SVG, 20px, muted → white on hover
```

---

## Animations & Interactions Summary

| Element | Animation | Trigger |
|---------|-----------|---------|
| Hero content | Staggered fadeUp (GSAP) | Page load |
| Service cards | fadeUp stagger 0.1s (GSAP) | ScrollTrigger enter |
| Stats numbers | Count from 0 to value | ScrollTrigger enter |
| Process line | Height grows 0→100% | ScrollTrigger scrub |
| Portfolio cards | fadeUp stagger 0.15s | ScrollTrigger enter |
| Testimonial cards | fadeUp stagger 0.1s | ScrollTrigger enter |
| Service cards | 3D tilt (perspective rotateX/Y) | mousemove |
| Navbar | bg color change | scroll > 80px |
| Canvas | opacity 1→0.3, camera Z 8→20 | scroll past hero |
| All sections | fadeUp default | ScrollTrigger enter |

---

## CSS Patterns to Implement

**Glassmorphism card:**
```css
.glass-card {
  background: rgba(12, 20, 53, 0.80);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(139, 92, 246, 0.18);
  border-radius: 16px;
}
```

**Gradient text:**
```css
.gradient-text {
  background: linear-gradient(135deg, #a78bfa 0%, #22d3ee 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

**Dot grid background:**
```css
.dot-grid {
  background-image: radial-gradient(rgba(139,92,246,0.15) 1px, transparent 1px);
  background-size: 32px 32px;
}
```

**Scanlines overlay (hero):**
```css
.scanlines::after {
  content: '';
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(0, 0, 0, 0.03) 2px,
    rgba(0, 0, 0, 0.03) 4px
  );
  pointer-events: none;
}
```

**Glow border animation (optional on cards):**
```css
@keyframes borderGlow {
  0%, 100% { border-color: rgba(139,92,246,0.18); }
  50%       { border-color: rgba(139,92,246,0.45); }
}
```

**Primary button:**
```css
.btn-primary {
  background: linear-gradient(135deg, #6d28d9, #0891b2);
  color: white;
  padding: 14px 32px;
  border-radius: 50px;
  font-family: 'Orbitron', sans-serif;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  transition: all 0.3s;
}
.btn-primary:hover {
  box-shadow: 0 0 40px rgba(109,40,217,0.5);
  transform: translateY(-2px);
}
```

---

## Responsive Breakpoints

```
Mobile:   < 640px   — 1 column, reduced padding, 3D scene simplified
Tablet:   640–1024px — 2 columns, medium padding
Desktop:  > 1024px  — full layout, 3D at full quality
Wide:     > 1440px  — max-width container (1280px) centered
```

On mobile, it's acceptable to reduce the Three.js scene complexity (fewer stars, no post-processing) for performance.

---

## Key Design Principles (Don't Break These)

1. **The 3D scene is non-negotiable.** It's the entire reason the page looks premium. Don't replace it with a static image or a simple CSS background.

2. **Never use emojis as icons.** Every icon must be an SVG path. Using emojis destroys the premium feel immediately.

3. **Orbitron for headings only.** It's heavy and cyberpunk — it would be unreadable for body text. DM Sans handles the reading, Orbitron handles the impact.

4. **Bloom makes the 3D magic.** Without `UnrealBloomPass`, the wireframes just look like lines. With it, they look like they're actually emitting neon light. Keep bloom strength between 1.2–1.8.

5. **The violet must stay dark and sophisticated.** `#6d28d9` not `#cc44ff`. The difference is enterprise vs. toy.

6. **Glassmorphism cards need real content behind them** to look good. The 3D scene provides this naturally on the hero. On other sections, the dark gradient bg with the dot-grid is enough.

7. **Every section needs a GSAP ScrollTrigger animation.** Content should never just "be there" — it should reveal itself as you scroll. Stagger child elements by 0.1–0.15s.

---

## Company Info (for content)

```
Company:   AXIOM AI
Tagline:   "Engineered for what's next."
Hero line: "We Build Intelligence That Scales."

Services:  AI Software Engineering, Intelligent Automation,
           Predictive Analytics, Neural Commerce,
           AI Infrastructure & MLOps, Strategic AI Consulting

Stats:     500+ projects, $2.4B revenue, 98% retention, 12 countries

Clients:   MeridianCorp, ApexGroup, StellarTech, PinnacleFinance,
           QuantumRetail, Nexus Logistics

CTA:       "4 new clients per quarter. Spots are limited."
Contact:   hello@axiom.ai
```

---

*This brief was generated from a working reference implementation. All visual decisions, measurements, and technical specifications are derived from the actual built page.*
