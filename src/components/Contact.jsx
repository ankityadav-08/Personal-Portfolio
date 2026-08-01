import { profile, social } from '../data/content.js'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <div className="eyebrow">Get in touch</div>
        <h2>Have a project that needs both good taste and good code?</h2>
        <p>
          I take on a small number of engagements each quarter — product
          design, front-end builds, and the occasional 3D experiment. Tell
          me what you're building.
        </p>
        <a href={`mailto:${profile.email}`} className="btn primary">
          {profile.email}
        </a>
        <div className="contact-links">
          {social.map((s) => (
            <a href={s.url} key={s.label} target="_blank" rel="noreferrer">
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
