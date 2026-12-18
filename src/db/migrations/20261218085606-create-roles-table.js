
module.exports = {
  async up (queryInterface) {
    await queryInterface.sequelize.query(`
      CREATE TABLE IF NOT EXISTS ROLES(
	    ID INT auto_increment PRIMARY KEY,
      NAME VARCHAR(255) NOT NULL UNIQUE,
      DESCRIPTION TEXT NOT NULL,
      CREATED_AT TIMESTAMP DEFAULT current_timestamp,
      UPDATED_AT TIMESTAMP DEFAULT current_timestamp ON UPDATE current_timestamp 
      );
      `);
  },

  async down (queryInterface) {
    await queryInterface.sequelize.query(`
      DROP TABLE IF EXISTS ROLES;
      `);
  }
};
