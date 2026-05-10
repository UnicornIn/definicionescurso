import styles from './Hero.module.css';
import delcyPhoto from '../assets/delcy-hero.jpeg';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <div className={styles.kicker}>Academia Rizos Felices · Masterclass en vivo</div>
        <h1 className={styles.h1}>
          Seminario de <em>Definiciones</em>.
        </h1>
        <div className={styles.author}>
          Con <strong>Delcy Giraldo</strong>, creadora de Rizos Felices y la mayor autoridad en rizos del mundo hispanohablante.
        </div>
        <p className={styles.lead}>
          Cuatro horas de formación intensiva para dominar el arte de definir. Porosidad, texturas, salud capilar y tratamientos — el protocolo profesional que ha formado a la generación más importante de expertos en rizos del mundo hispanohablante.
        </p>
        <a href="#precio" className={styles.ctaPrimary}>
          Reservar mi cupo
          <span className={styles.arrow}>→</span>
        </a>
        <div className={styles.heroMicro}>Cupos limitados · Acceso en vivo + grabación</div>
      </div>
      <div className={styles.heroVisual}>
        <img
          src={delcyPhoto}
          alt="Delcy Giraldo"
          className={styles.portraitFrame}
        />
        <div className={styles.caption}>Un método, veinte años. Enseñado por su autora.</div>
      </div>
    </section>
  );
}
