module.exports = {
  async up (queryInterface) {
    await queryInterface.sequelize.query(`
      ALTER TABLE EXPENSES ADD CONSTRAINT CATEGORY_ID FOREIGN KEY (CATEGORY_ID) REFERENCES CATEGORIES(ID)
      ON UPDATE CASCADE
      ON DELETE SET NULL;
      `);
  },

  async down (queryInterface) {
    await queryInterface.sequelize.query(`
      ALTER TABLE EXPENSES DROP FOREIGN KEY CATEGORY_ID;
      `);
  }
};