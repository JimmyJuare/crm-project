'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {

     await queryInterface.createTable('clients', {
    id: {
      type: Sequelize.INTEGER,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true
    },
    clientName: {
      type: Sequelize.STRING,
      allowNull: false
    },
    clientEmail: {
      type: Sequelize.STRING,
      allowNull: false
    },
    clientPhone: {
      type: Sequelize.STRING,
      allowNull: false
    },
    clientAddress: {
      type: Sequelize.STRING,
      allowNull: false
    }
  });

  },

  async down (queryInterface, Sequelize) {
    
    await queryInterface.dropTable('clients');
  
  }
};
