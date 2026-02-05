import { FaWhatsapp } from 'react-icons/fa'
import styles from '../WhatsappButton/styles.module.css'

export default function WhatsappButton() {
  return (
    <a
      href="https://wa.me/5599999999999"
      target="_blank"
      rel="noopener noreferrer"
      className={styles.whatsapp}
      aria-label="Falar no WhatsApp"
    >
      <FaWhatsapp />
    </a>
  )
}
