import styles from '../Plans/styles.module.css'


export default function Services() {
  return (
    <section className={styles.services} id="servicos">
      <div className={styles.container}>
        <header className={styles.header}>
          <h2>Nossos serviços</h2>
          <p>
            Serviços pensados para valorizar seu estilo e manter seu visual
            sempre em dia.
          </p>
        </header>

        <div className={styles.grid}>
          <div className={styles.card}>
            <span className={styles.icon}>✂️</span>
            <h3>Corte masculino</h3>
            <p>
              Cortes modernos e clássicos feitos de acordo com seu estilo e
              formato de rosto.
            </p>
          </div>

          <div className={styles.card}>
            <span className={styles.icon}>🪒</span>
            <h3>Barba</h3>
            <p>
              Barba desenhada na navalha, com acabamento preciso e visual
              alinhado.
            </p>
          </div>

          <div className={styles.card}>
            <span className={styles.icon}>💈</span>
            <h3>Corte + Barba</h3>
            <p>
              O combo completo para quem busca praticidade e estilo em um só
              atendimento.
            </p>
          </div>

          <div className={styles.card}>
            <span className={styles.icon}>🧔</span>
            <h3>Sobrancelha masculina</h3>
            <p>
              Acabamento discreto para realçar o olhar sem perder a naturalidade.
            </p>
          </div>
        </div>

        <div className={styles.ctaWrapper}>
          <a
            href="https://wa.me/SEUNUMERO"
            target="_blank"
            rel="noreferrer"
            className={styles.cta}
          >
            Agendar meu horário
          </a>

          <span className={styles.microcopy}>
            Atendimento com horário marcado
          </span>
        </div>
      </div>
    </section>
  );
}
