import { skillGroups } from '../data/content.js'
import Reveal from './Reveal.jsx'

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <Reveal className="section-head" as="div">
          <div>
            <div className="eyebrow">Capability map</div>
            <h2>Where I spend my time.</h2>
          </div>
        </Reveal>

        <Reveal className="skills-grid" as="div">
          {skillGroups.map((group) => (
            <div className="skill-col" key={group.category}>
              <h4>{group.category}</h4>
              {group.items.map((item) => (
                <div className="skill-item" key={item.name}>
                  <div className="name">
                    {item.name} <small>{item.label}</small>
                  </div>
                  <div className="ticks">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <i key={i} className={i < item.level ? 'on' : ''}></i>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
