const { Sequelize } = require('sequelize');
const path = require('path');
const defineCategory = require('./Category');
const defineArticle = require('./Article');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '..', 'database.sqlite'),
  logging: false,
});

const Category = defineCategory(sequelize);
const Article = defineArticle(sequelize);

Category.hasMany(Article, { foreignKey: 'categoryId' });
Article.belongsTo(Category, { foreignKey: 'categoryId' });

module.exports = {
  sequelize,
  Category,
  Article,
};
