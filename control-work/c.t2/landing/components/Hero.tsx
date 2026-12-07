import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="start" className={styles.hero}>
      <span className={styles.badge}>Новая версия 2.0 уже доступна</span>
      <h1 className={styles.title}>
        Управляйте метриками бизнеса в одном окне
      </h1>
      <p className={styles.subtitle}>
        Собирайте данные из всех источников, стройте понятные дашборды и принимайте решения на основе точных цифр без сложной настройки.
      </p>
      <div className={styles.actions}>
        <button type="button" className={styles.cta}>
          Попробовать бесплатно
        </button>
        <button type="button" className={styles.secondaryCta}>
          Смотреть демо
        </button>
      </div>
    </section>
  );
}
