import styles from './Curriculum.module.css';

export default function Curriculum() {
  return (
    <section className={styles.curriculum} id="contenido">
      <div className={styles.inner}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionLabel}>Contenido</div>
          <div>
            <h2 className={styles.sectionTitle}>
              Cuatro horas. <em>Un método</em> completo.
            </h2>
          </div>
        </div>

        <div className={styles.grid}>
          <div className={styles.block}>
            <div className={styles.number}>01</div>
            <h4>Dominio de la porosidad</h4>
            <p>Aprende a leer la porosidad del cabello y a elegir con precisión entre Crema y Leave-in según lo que la fibra necesita. Fin de las decisiones improvisadas.</p>
          </div>
          <div className={styles.block}>
            <div className={styles.number}>02</div>
            <h4>Dominio de las texturas</h4>
            <p>El rizo no es uno. Es ensortijado, lanoso, laminado. Aprende a identificar cada textura y a aplicar el Gel con la técnica correcta para cada una.</p>
          </div>
          <div className={styles.block}>
            <div className={styles.number}>03</div>
            <h4>Salud capilar</h4>
            <p>Diagnóstico profesional con capilógrafo y con las herramientas del celular. Cómo leer el cuero cabelludo y cómo elegir el Shampoo adecuado.</p>
          </div>
          <div className={styles.block}>
            <div className={styles.number}>04</div>
            <h4>Tratamientos</h4>
            <p>Crecimiento, nutrición, humectación e hidratación. El protocolo completo para devolverle al cabello lo que el tiempo le quita.</p>
          </div>
          <div className={`${styles.block} ${styles.bonus}`}>
            <div>
              <span className={styles.bonusLabel}>Bonus incluido</span>
              <div className={styles.number}>+</div>
            </div>
            <div>
              <h4>Corte en capas tridimensionales</h4>
              <p>Técnica exclusiva de Delcy Giraldo. El corte que multiplica la definición sin perder densidad — enseñado en detalle como parte del seminario.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
