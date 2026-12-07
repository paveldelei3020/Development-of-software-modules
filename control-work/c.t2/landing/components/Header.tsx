import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <a href="#" className={styles.logo}>
          Metric<span>Flow</span>
        </a>
        <nav className={styles.nav}>
          <a href="#features">Возможности</a>
          <a href="#analytics">Аналитика</a>
          <a href="#contacts">Контакты</a>
        </nav>
        <a href="#start" className={styles.btn}>
          Начать бесплатно
        </a>
      </div>
    </header>
  );
}
