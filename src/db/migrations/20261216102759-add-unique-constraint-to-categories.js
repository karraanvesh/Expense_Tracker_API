
module.exports = {
  async up (queryInterface) {
    await queryInterface.sequelize.query(`
      ALTER TABLE CATEGORIES ADD CONSTRAINT unique_category_name UNIQUE(NAME);
      `);
  },

  async down (queryInterface) {
    await queryInterface.sequelize.query(`
      ALTER TABLE CATEGORIES DROP CONSTRAINT unique_category_name;
      `);
  }
};
