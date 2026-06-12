import { useState } from 'react'

const links = [
  ['#home', 'Home'],
  ['#about', 'About Me'],
  ['#skills', 'Skills'],
  ['#pr', 'Public Relations'],
  ['#projects', 'Projects'],
  ['#photo', 'Photography'],
  ['#contact', 'Contact'],
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="nav">
      <div className="nav-inner">
        <div className="logo">Linh <span>Chung</span></div>
        <button className="burger" onClick={() => setOpen((o) => !o)}>&#9776;</button>
        <nav className={`nav-links${open ? ' show' : ''}`} id="navlinks">
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}
