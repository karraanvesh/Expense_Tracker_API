module.exports = {
  async up (queryInterface) {
    await queryInterface.sequelize.query(`
      CREATE TABLE IF NOT EXISTS EXPENSES (
        ID INT AUTO_INCREMENT PRIMARY KEY,
        NAME VARCHAR(255) NOT NULL,
        AMOUNT DECIMAL(8,2) NOT NULL,
        USER_ID INT NOT NULL,
        CATEGORY_ID INT NOT NULL,
        created_at TIMESTAMP DEFAULT current_timestamp,
        updated_at TIMESTAMP DEFAULT current_timestamp ON UPDATE current_timestamp,
        FOREIGN KEY (USER_ID) REFERENCES USERS(ID) ON DELETE CASCADE ON UPDATE CASCADE,
        FOREIGN KEY (CATEGORY_ID) REFERENCES CATEGORIES(ID) ON DELETE CASCADE ON UPDATE CASCADE
      );`);
  },

  async down (queryInterface) {
    await queryInterface.sequelize.query(`
      DROP TABLE IF EXISTS EXPENSES;
      `);
  }
};
