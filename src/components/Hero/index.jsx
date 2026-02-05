import styles from '../Hero/styles.module.css'
import { motion } from "framer-motion";
import { fadeUp } from "../../utils/animations";


export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay} />

      <motion.div
        className={styles.content}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        <h1>Mais que um corte. Um estilo que impõe respeito.</h1>
        <p>Experiência, precisão e atendimento de alto nível.</p>

        <motion.a
          href="#"
          className={styles.cta}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Agendar agora
        </motion.a>
      </motion.div>
    </section>
  );
}