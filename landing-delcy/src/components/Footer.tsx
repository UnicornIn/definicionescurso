import styles from './Footer.module.css';

export default function Footer() {
  return (
    <>
      <section className={styles.footerCta}>
        <h2>Cupos <em>limitados</em>.</h2>
        <p>El seminario se dicta en vivo con cupo controlado para garantizar la calidad pedagógica.</p>
        <a href="http://wa.me/573128487838" className={styles.ctaPrimary}>
          Inscribirme — USD 69 / COP 300.000
          <span className={styles.arrow}>→</span>
        </a>
      </section>

      <footer className={styles.footerMini}>
        <div>Rizos Felices · Academia</div>
        <div>rizosfelices.com/academia</div>
      </footer>
    </>
  );
}
