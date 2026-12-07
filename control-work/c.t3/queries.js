const { sequelize, Category, Article } = require('./models');

async function runQueries() {
  try {
    await sequelize.sync();

    console.log('\n--- 1. Все статьи ---');
    const allArticles = await Article.findAll();
    console.log(JSON.stringify(allArticles, null, 2));

    console.log('\n--- 2. Статья с ID = 1 ---');
    const articleById = await Article.findByPk(1);
    console.log(JSON.stringify(articleById, null, 2));

    console.log('\n--- 3. Все статьи категории «Спорт» ---');
    const sportArticles = await Article.findAll({
      include: [
        {
          model: Category,
          where: { name: 'Спорт' },
        },
      ],
    });
    console.log(JSON.stringify(sportArticles, null, 2));

    console.log('\n--- 4. Создание новой статьи ---');
    const newArticle = await Article.create({
      title: 'Выставка современного искусства',
      content: 'Обзор главных экспонатов новой галереи.',
      categoryId: 4, 
    });
    console.log('Создана статья:', JSON.stringify(newArticle, null, 2));


    console.log('\n--- 5. Все категории ---');
    const allCategories = await Category.findAll();
    console.log(JSON.stringify(allCategories, null, 2));

  } catch (error) {
    console.error('Ошибка при выполнении запросов:', error);
  } finally {
    await sequelize.close();
  }
}

runQueries();
