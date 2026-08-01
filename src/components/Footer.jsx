import { profile } from '../data/content.js'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer>
      <div className="wrap" style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
        <span>© {year} {profile.name.toUpperCase()} — ALL RIGHTS RESERVED</span>
        <span>BUILT IN THE BROWSER</span>
      </div>
    </footer>
  )
}
