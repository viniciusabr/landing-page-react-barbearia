import { useEffect, useState } from 'react'
import styles from '../Header/styles.module.css'
import { FaBars, FaTimes } from 'react-icons/fa'
import { useActiveSection } from '../../Hooks/useActiveSection.js'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const activeSection = useActiveSection(['inicio', 'sobre', 'planos'])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`${styles.container} ${scrolled ? styles.scrolled : ''}`}
    >
      <div className={styles.content}>
        {/* logo */}
        <span className={styles.logo}>Logo Barbearia</span>

        {/* menu desktop */}
        <nav className={styles.desktopMenu}>
          <a
            href="#inicio"
            className={activeSection === 'inicio' ? styles.active : ''}
          >
            Início
          </a>

          <a
            href="#sobre"
            className={activeSection === 'sobre' ? styles.active : ''}
          >
            Sobre
          </a>

          <a
            href="#planos"
            className={activeSection === 'planos' ? styles.active : ''}
          >
            Planos
          </a>
          
        </nav>

        {/* botão menu mobile */}
        <button
          className={styles.menuButton}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* menu mobile */}
      {menuOpen && (
        <nav className={styles.mobileMenu}>
          <a
            href="#inicio"
            className={activeSection === 'inicio' ? styles.active : ''}
            onClick={() => setMenuOpen(false)}
          >
            Início
          </a>

          <a
            href="#sobre"
            className={activeSection === 'sobre' ? styles.active : ''}
            onClick={() => setMenuOpen(false)}
          >
            Sobre
          </a>

          <a
            href="#planos"
            className={activeSection === 'planos' ? styles.active : ''}
            onClick={() => setMenuOpen(false)}
          >
            Planos
          </a>
        </nav>
      )}
    </header>
  )
}
