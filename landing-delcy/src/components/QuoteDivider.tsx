import styles from './QuoteDivider.module.css';

export default function QuoteDivider() {
  return (
    <section className={styles.quoteDivider}>
      <div className={styles.mark}>"</div>
      <blockquote className={styles.blockquote}>
        Definir un rizo no es improvisar. Es <em>leer la porosidad</em>, reconocer la textura, elegir con precisión.
      </blockquote>
      <cite className={styles.cite}>— Delcy Giraldo</cite>
    </section>
  );
}
