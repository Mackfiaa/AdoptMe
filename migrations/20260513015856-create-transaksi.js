'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('transaksis', {
      id_transaksi: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      id_hewan: {
        type: Sequelize.INTEGER,
        references:{
          model: 'hewans',
          key: 'id_hewan'
        },
        allowNull: false
      },
      id_user: {
        type: Sequelize.INTEGER,
        references:{
          model: 'users',
          key: 'id_user'
        },
        allowNull: false
      },
      tanggal_pengajuan: {
        type: Sequelize.DATE
      },
      pesan_adopter: {
        type: Sequelize.TEXT
      },
      status_transaksi: {
        type: Sequelize.ENUM('menunggu', 'disetujui', 'ditolak')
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
    await queryInterface.dropTable('transaksis');
  }
};