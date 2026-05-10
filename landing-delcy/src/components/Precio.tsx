import styles from './Precio.module.css';

export default function Precio() {
  return (
    <section className={styles.precio} id="precio">
      <div className={styles.content}>
        <div className={styles.small}>Inversión</div>
        <h2 className={styles.h2}>
          Un método <em>completo</em>. <br />Un precio accesible.
        </h2>
        <div className={styles.priceDisplay}>
          <div>
            <div className={styles.price}>USD 69</div>
            <span className={styles.label}>Mercados internacionales</span>
          </div>
          <div className={styles.divider}></div>
          <div>
            <div className={styles.price}>COP 300.000</div>
            <span className={styles.label}>Colombia</span>
          </div>
        </div>
        <a href="http://wa.me/573128487838" className={styles.ctaPrimary}>
          Reservar mi cupo
          <span className={styles.arrow}>→</span>
        </a>
      </div>
    </section>
  );
}
