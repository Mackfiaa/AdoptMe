'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('owners', {
      id_owner: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      nama_owner: {
        type: Sequelize.STRING
      },
      tlp_owner: {
        type: Sequelize.STRING
      },
      id_daerah: {
        type: Sequelize.INTEGER,
        references:{
          model: 'daerahs',
          key: 'id_daerah'
        },
        allowNull: false
      },
      id_akun: {
        type: Sequelize.INTEGER,
        references:{
          model: 'akuns',
          key: 'id_akun'
        },
        allowNull: false
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('owners');
  }
};