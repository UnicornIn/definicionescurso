import styles from './Incluye.module.css';

export default function Incluye() {
  return (
    <section className={styles.incluye} id="metodo">
      <div className={styles.inner}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionLabel}>Qué incluye</div>
          <div>
            <h2 className={styles.sectionTitle}>
              Formación completa, no solo una clase.
            </h2>
          </div>
        </div>

        <div className={styles.grid}>
          <div className={styles.item}>
            <div className={styles.num}>i.</div>
            <p>4 horas de clase en vivo con Delcy Giraldo</p>
          </div>
          <div className={styles.item}>
            <div className={styles.num}>ii.</div>
            <p>Acceso a la grabación por 30 días</p>
          </div>
          <div className={styles.item}>
            <div className={styles.num}>iii.</div>
            <p>Manual digital con el contenido de cada módulo</p>
          </div>
          <div className={styles.item}>
            <div className={styles.num}>iv.</div>
            <p>Certificado de asistencia firmado por Rizos Felices Academia</p>
          </div>
          <div className={styles.item}>
            <div className={styles.num}>v.</div>
            <p>Acceso al grupo privado de egresados del seminario</p>
          </div>
          <div className={styles.item}>
            <div className={styles.num}>vi.</div>
            <p>Descuento exclusivo en productos de la Línea Special</p>
          </div>
        </div>
      </div>
    </section>
  );
}
