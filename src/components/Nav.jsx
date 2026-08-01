import { useState } from 'react'
import { profile } from '../data/content.js'

export default function Nav() {
  const [open, setOpen] = useState(false)

  const close = () => setOpen(false)

  return (
    <header>
      <nav>
        <a href="#" className="logo">
          <span className="logo-mark"></span>
          {profile.logo}
        </a>

        <div className={`nav-links ${open ? 'open' : ''}`} id="navLinks">
          <a href="#work" onClick={close}>Work</a>
          <a href="#about" onClick={close}>About</a>
          <a href="#skills" onClick={close}>Skills</a>
          <a href="#contact" onClick={close}>Contact</a>
        </div>

        <a href="#contact" className="nav-cta">Start a project</a>

        <button
          className="menu-btn"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>
    </header>
  )
}
