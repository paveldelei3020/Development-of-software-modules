import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer id="contacts" className={styles.footer}>
      <div className={styles.container}>
        <p className={styles.copy}>
          © 2026 MetricFlow. Все права защищены.
        </p>
        <div className={styles.links}>
          <a href="#features">Возможности</a>
          <a href="#privacy">Политика конфиденциальности</a>
          <a href="#terms">Условия использования</a>
        </div>
      </div>
    </footer>
  );
}
