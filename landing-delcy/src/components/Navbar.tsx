import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <div className={styles.topbar}>
      <div className={styles.logo}>
        Rizos <span>Felices</span> · Academia
      </div>
      <nav className={styles.nav}>
        <a href="#metodo">Método</a>
        <a href="#delcy">Delcy</a>
        <a href="#contenido">Contenido</a>
        <a href="#precio">Inscripción</a>
      </nav>
    </div>
  );
}
