import styles from './styles.module.css'

export default function Features() {
  return (
   
     <section className={styles.features}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h2>Por que escolher nossa barbearia</h2>
          <p>
            Mais do que um corte, uma experiência pensada nos detalhes.
          </p>
        </header>

        <div className={styles.grid}>
          <div className={styles.card}>
            <span className={styles.icon}>💈</span>
            <h3>Atendimento com horário marcado</h3>
            <p>Respeito total ao seu tempo. Aqui você não espera.</p>
          </div>

          <div className={styles.card}>
            <span className={styles.icon}>🧔</span>
            <h3>Profissionais experientes</h3>
            <p>
              Cortes modernos e clássicos feitos por quem entende de estilo
              masculino.
            </p>
          </div>

          <div className={styles.card}>
            <span className={styles.icon}>🎯</span>
            <h3>Atenção aos detalhes</h3>
            <p>
              Cada corte e cada barba são feitos com precisão e cuidado.
            </p>
          </div>

          <div className={styles.card}>
            <span className={styles.icon}>🪑</span>
            <h3>Ambiente confortável</h3>
            <p>
              Um espaço pensado para você relaxar enquanto cuida do visual.
            </p>
          </div>

          <div className={styles.card}>
            <span className={styles.icon}>⭐</span>
            <h3>Clientes que sempre voltam</h3>
            <p>Qualidade que cria confiança e fidelidade.</p>
          </div>
          <div className={styles.card}>
            <span className={styles.icon}>🧼</span>
            <h3>Higiene e cuidado</h3>
            <p>
              Ferramentas higienizadas a cada atendimento, seguindo padrões
              de segurança e limpeza.
            </p>
          </div>
        </div>
      </div>
    </section>
  


  )
}
