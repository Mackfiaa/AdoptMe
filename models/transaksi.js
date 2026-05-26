'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class transaksi extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.belongsTo(models.hewan, { foreignKey: 'id_hewan' });
      this.belongsTo(models.user, { foreignKey: 'id_user' });
    }
  }
  transaksi.init({
    id_transaksi:{ 
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER
    },
    id_hewan:{ 
      allowNull: false,
      type: DataTypes.INTEGER
    },
    id_user:{ 
      allowNull: false,
      type: DataTypes.INTEGER
    },
    tanggal_pengajuan: DataTypes.DATE,
    pesan_adopter: DataTypes.TEXT,
    status_transaksi: DataTypes.ENUM('menunggu', 'disetujui', 'ditolak')
  }, {
    sequelize,
    modelName: 'transaksi',
  });
  return transaksi;
};