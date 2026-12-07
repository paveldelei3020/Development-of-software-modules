const { sequelize, Category, Article } = require('./models');

async function seed() {
  try {
    await sequelize.sync({ force: true });
    console.log('Таблицы успешно созданы.');

    const categories = await Category.bulkCreate([
      { name: 'Спорт' },
      { name: 'Технологии' },
      { name: 'Наука' },
      { name: 'Культура' },
    ]);

    await Article.bulkCreate([
      {
        title: 'Финал чемпионата мира по футболу',
        content: 'Подробный обзор решающего матча турнира.',
        categoryId: categories[0].id,
      },
      {
        title: 'Итоги зимней олимпиады',
        content: 'Медальный зачет и главные рекорды сезона.',
        categoryId: categories[0].id,
      },
      {
        title: 'Новое поколение нейросетей',
        content: 'Как языковые модели меняют разработку ПО.',
        categoryId: categories[1].id,
      },
      {
        title: 'Открытие экзопланеты в обитаемой зоне',
        content: 'Астрономы обнаружили планету с признаками атмосферы.',
        categoryId: categories[2].id, 
      },
    ]);

    console.log('Тестовые данные успешно добавлены.');
  } catch (error) {
    console.error('Ошибка при заполнении БД:', error);
  } finally {
    await sequelize.close();
  }
}

seed();
