import { about, profile } from '../data/content.js'
import Reveal from './Reveal.jsx'

export default function About() {
  return (
    <section id="about">
      <div className="wrap about-grid">
        <div>
          <Reveal className="portrait">
            <img src="/pic.jpg" alt="Ankit Kumar" /></Reveal>
          <div className="facts">
            <div>
              Based in <span>{profile.location}</span>
            </div>
            <div>
              Focus <span>{profile.focus}</span>
            </div>
            <div>
              Currently <span>{profile.availability}</span>
            </div>
            <div>
              Tools <span>{profile.tools}</span>
            </div>
          </div>
        </div>

        <Reveal className="about-copy" as="div">
          <div className="eyebrow">About</div>
          <h2 style={{ margin: '16px 0 26px' }}>{about.heading}</h2>
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <div className="tag-row">
            {about.tags.map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
