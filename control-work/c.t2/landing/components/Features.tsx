import styles from './Features.module.css';

interface FeatureItem {
  id: number;
  code: string;
  title: string;
  description: string;
}

const featuresList: FeatureItem[] = [
  {
    id: 1,
    code: '01',
    title: 'Отчёты в реальном времени',
    description: 'Данные обновляются мгновенно без перезагрузки страницы и ручной выгрузки таблиц.',
  },
  {
    id: 2,
    code: '02',
    title: 'Готовые интеграции',
    description: 'Подключайте CRM, рекламные кабинеты и базы данных за пару кликов без помощи разработчиков.',
  },
  {
    id: 3,
    code: '03',
    title: 'Умные уведомления',
    description: 'Система автоматически предупредит в Telegram или на почту при резком падении конверсии.',
  },
];

export default function Features() {
  return (
    <section id="features" className={styles.section}>
      <div className={styles.heading}>
        <h2>Почему выбирают MetricFlow</h2>
        <p>Всё необходимое для контроля роста продукта</p>
      </div>
      <div className={styles.grid}>
        {featuresList.map((item) => (
          <article key={item.id} className={styles.card}>
            <div className={styles.icon}>{item.code}</div>
            <h3 className={styles.cardTitle}>{item.title}</h3>
            <p className={styles.cardText}>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
