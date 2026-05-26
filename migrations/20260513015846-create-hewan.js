'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('hewans', {
      id_hewan: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      nama_hewan: {
        type: Sequelize.STRING
      },
      kategori_hewan: {
        type: Sequelize.ENUM('kucing', 'anjing', 'kelinci')
      },
      foto: {
        type: Sequelize.STRING
      },
      jenis_kelamin: {
        type: Sequelize.ENUM('jantan', 'betina')
      },
      ras: {
        type: Sequelize.STRING
      },
      deskripsi: {
        type: Sequelize.TEXT
      },
      status_adopsi: {
        type: Sequelize.ENUM('tersedia', 'diadopsi')
      },
      id_owner: {
        type: Sequelize.INTEGER,
        references:{
          model: 'owners',
          key: 'id_owner'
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
    await queryInterface.dropTable('hewans');
  }
};