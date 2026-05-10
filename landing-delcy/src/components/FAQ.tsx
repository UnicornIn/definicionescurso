import styles from './FAQ.module.css';

export default function FAQ() {
  return (
    <section className={styles.faq}>
      <div className={styles.inner}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionLabel}>Preguntas frecuentes</div>
          <div>
            <h2 className={styles.sectionTitle}>
              Lo que conviene <em>saber</em> antes de inscribirse.
            </h2>
          </div>
        </div>

        <div className={styles.list}>
          <div className={styles.item}>
            <h4>¿Necesito experiencia previa?</h4>
            <p>Sí. El seminario está diseñado para profesionales que ya trabajan con cabello. Se asume conocimiento técnico de base.</p>
          </div>
          <div className={styles.item}>
            <h4>¿Puedo ver la grabación si no puedo asistir en vivo?</h4>
            <p>Sí. Tienes acceso a la grabación por 30 días desde la fecha del seminario.</p>
          </div>
          <div className={styles.item}>
            <h4>¿Incluye productos?</h4>
            <p>No. El seminario se centra en el método y el diagnóstico. Los productos de la Línea Special se pueden adquirir por separado con descuento exclusivo para egresadas.</p>
          </div>
          <div className={styles.item}>
            <h4>¿El certificado tiene validez profesional?</h4>
            <p>El certificado acredita la asistencia y el contenido estudiado en la Academia Rizos Felices, reconocida en el circuito de educación especializada en rizos.</p>
          </div>
          <div className={styles.item}>
            <h4>¿Puedo tomarlo junto con el curso de Crecimiento de Salones?</h4>
            <p>Sí. Los dos seminarios son complementarios: uno domina la técnica, el otro domina el negocio. Muchas profesionales se inscriben a ambos.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
