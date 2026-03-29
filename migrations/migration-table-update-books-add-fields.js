module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('Books', 'description', { type: Sequelize.TEXT });
    await queryInterface.addColumn('Books', 'year', { type: Sequelize.INTEGER });
    await queryInterface.addColumn('Books', 'category_id', {
      type: Sequelize.INTEGER,
      references: { model: 'Categories', key: 'id' },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL'
    });
  },
  down: async (queryInterface) => {
    await queryInterface.removeColumn('Books', 'category_id');
    await queryInterface.removeColumn('Books', 'year');
    await queryInterface.removeColumn('Books', 'description');
  }
};
