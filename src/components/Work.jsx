import { projects } from '../data/content.js'
import Reveal from './Reveal.jsx'

export default function Work() {
  const count = String(projects.length).padStart(2, '0')

  return (
    <section id="work">
      <div className="wrap">
        <Reveal className="section-head" as="div">
          <div>
            <div className="eyebrow">Selected work</div>
            <h2>Three projects, three different problems.</h2>
          </div>
          <div className="count">
            ({count} / {count})
          </div>
        </Reveal>

        <div className="work-grid">
          {projects.map((project) => (
            <Reveal className="card" as="article" key={project.title}>
              <div className="card-media">
                <div className="glyph">{project.glyph}</div>
              </div>
              <div className="card-body">
                <div className="card-top">
                  <h3>{project.title}</h3>
                  <span className="year">{project.year}</span>
                </div>
                <p>{project.description}</p>
                <div className="card-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <a href={project.url} className="card-link">
                  View case study <span className="arrow">→</span>
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
