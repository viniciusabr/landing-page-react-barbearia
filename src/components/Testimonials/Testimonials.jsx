import styles from "./styles.module.css";

export function Testimonials() {
  return (
    <section className={styles.testimonials} id="depoimentos">
      <div className={styles.container}>
        <header className={styles.header}>
          <h2>O que nossos clientes dizem</h2>
          <p>
            A satisfação de quem já passou pela nossa cadeira é o nosso maior
            diferencial.
          </p>
        </header>

        <div className={styles.grid}>
          <div className={styles.card}>
            <p className={styles.text}>
              “Atendimento top, ambiente muito organizado e o corte ficou
              exatamente como eu queria.”
            </p>
            <span className={styles.name}>— Carlos Henrique</span>
          </div>

          <div className={styles.card}>
            <p className={styles.text}>
              “Barba feita na navalha, muito capricho. Já virei cliente fixo.”
            </p>
            <span className={styles.name}>— Rafael Souza</span>
          </div>

          <div className={styles.card}>
            <p className={styles.text}>
              “Pontualidade, profissionalismo e qualidade. Recomendo demais.”
            </p>
            <span className={styles.name}>— Matheus Lima</span>
          </div>
        </div>

        <div className={styles.ctaWrapper}>
          <a
            href="https://wa.me/SEUNUMERO"
            target="_blank"
            rel="noreferrer"
            className={styles.cta}
          >
            Quero agendar agora
          </a>
        </div>
      </div>
    </section>
  );
}
