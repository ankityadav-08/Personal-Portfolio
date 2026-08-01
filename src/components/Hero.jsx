import { profile } from '../data/content.js'
import HeroScene from './HeroScene.jsx'

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <div className="eyebrow">{profile.role}</div>
          <h1>
            I build software that feels <em>inevitable</em>.
          </h1>
          <p className="lede">
            {profile.name} — a software developer working across
            front-end, backend, and 3D on the web. I turn client briefs
            and side-project ideas into shipped, working products.
          </p>
          <div className="hero-actions">
            <a href="#work" className="btn primary">
              View selected work →
            </a>
            <a href="#contact" className="btn ghost">
              Get in touch
            </a>
          </div>
        </div>

        <HeroScene />
      </div>
    </section>
  )
}
