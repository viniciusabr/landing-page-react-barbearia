import styles from '../Benefits/styles.module.css'
import imgBarbearia from '../../assets/about-barbearia.jpg'


export default function About() {
  return (
    <section className={styles.about} id="sobre">
      <div className={styles.container}>
        <div className={styles.text}>
          <h2>Mais que um corte. Uma experiência completa.</h2>

          <p>
            Nossa barbearia nasceu para homens que valorizam estilo,
            atitude e cuidado pessoal.
          </p>

          <p>
            Do atendimento ao acabamento final, cada detalhe é pensado
            para entregar mais do que um corte — uma experiência que
            reflete quem você é.
          </p>
        </div>

        <div className={styles.image}>
          <img
            src={imgBarbearia}
            alt="Experiência na barbearia"
          />
        </div>
      </div>
    </section>
  );
}

