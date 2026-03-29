module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('Authors', {
            id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
            name: { type: Sequelize.STRING, allowNull: false },
            bio: { type: Sequelize.TEXT },
            createdAt: { type: Sequelize.DATE },
            updatedAt: { type: Sequelize.DATE }
        });
    },
    down: async (queryInterface) => {
        await queryInterface.dropTable('Authors');
    }
};
