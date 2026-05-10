import styles from './Audiencia.module.css';

export default function Audiencia() {
  return (
    <section className={styles.audiencia}>
      <div className={styles.inner}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionLabel}>Para quién</div>
          <div>
            <h2 className={styles.sectionTitle}>
              Diseñado para <em>profesionales</em> que buscan dominio técnico.
            </h2>
          </div>
        </div>

        <div className={styles.grid}>
          <ul>
            <li>
              <span className={styles.idx}>i.</span>
              <p>Estilistas que trabajan con rizos y quieren pasar del ensayo-error al método.</p>
            </li>
            <li>
              <span className={styles.idx}>ii.</span>
              <p>Dueñas y dueños de salón que quieren estandarizar la calidad del servicio en su equipo.</p>
            </li>
          </ul>
          <ul>
            <li>
              <span className={styles.idx}>iii.</span>
              <p>Profesionales certificados en otras metodologías que quieren incorporar el marco Rizos Felices.</p>
            </li>
            <li>
              <span className={styles.idx}>iv.</span>
              <p>Estudiantes avanzados de estética y peluquería con foco en rizos.</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
