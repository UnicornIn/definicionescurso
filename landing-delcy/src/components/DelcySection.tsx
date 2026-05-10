import styles from './DelcySection.module.css';
import delcyPhoto from '../assets/delcy-section.jpeg';

export default function DelcySection() {
  return (
    <section className={styles.section} id="delcy">
      <div className={styles.inner}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionLabel}>Instructora</div>
          <div>
            <h2 className={styles.sectionTitle}>
              La <em>autoridad</em> detrás del método.
            </h2>
          </div>
        </div>

        <div className={styles.grid}>
          <div className={styles.portraitWrapper}>
            <img
              src={delcyPhoto}
              alt="Delcy Giraldo"
              className={styles.portrait}
            />
          </div>
          <div className={styles.text}>
            <h3>Delcy Giraldo</h3>
            <p>
              Delcy Giraldo es la creadora de Rizos Felices y la fundadora de la cadena de salones especializados en rizos más grande del mundo hispanohablante.
            </p>
            <p>
              Es la autora del Rizotipo, la Teoría del Encogimiento, los Cortes Bimodales y el método LFE — el marco diagnóstico que hoy utilizan miles de estilistas en Colombia, México, Ecuador, España, Italia, Puerto Rico, Chile y Estados Unidos.
            </p>
            <p>
              Durante más de veinte años ha formado a la generación que está redefiniendo el estándar técnico del trabajo con rizos. En este seminario enseña personalmente el método completo.
            </p>
            <div className={styles.methodsList}>
              <span>Rizotipo</span>
              <span>Teoría del Encogimiento</span>
              <span>Cortes Bimodales</span>
              <span>Método LFE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
