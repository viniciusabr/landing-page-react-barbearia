import styles from '../Footer/styles.module.css'

import { FaWhatsapp, FaInstagram, FaLinkedin } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>

        <div className={styles.top}>
          <span className={styles.logo}>Alta Performance</span>

          <nav>
            <ul className={styles.menu}>
              <li><a href="#inicio">Início</a></li>
              <li><a href="#sobre">Sobre</a></li>
              <li><a href="#planos">Planos</a></li>
            </ul>
          </nav>
        </div>

        <div className={styles.middle}>
          <div className={styles.contact}>
            <a
              href="https://wa.me/5599999999999"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.whatsapp}
            >
              <FaWhatsapp />
              Falar no WhatsApp
            </a>
          </div>

          <div className={styles.socials}>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="LinkedIn"><FaLinkedin /></a>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © {new Date().getFullYear()} Alta Performance.
            Todos os direitos reservados.
          </p>

          <div className={styles.legal}>
            <a href="/politica-de-privacidade">Política de Privacidade</a>
            <span>•</span>
            <a href="/termos-de-uso">Termos de Uso</a>
          </div>
        </div>

      </div>
    </footer>
  )
}

