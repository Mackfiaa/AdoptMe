'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class hewan extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.hasMany(models.transaksi, { foreignKey: 'id_hewan' });
      this.belongsTo(models.owner, { foreignKey: 'id_owner' });
    }
  }
  hewan.init({
    id_hewan:{ 
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER
    },
    nama_hewan: DataTypes.STRING,
    kategori_hewan: DataTypes.ENUM('kucing', 'anjing', 'kelinci'),
    foto: DataTypes.STRING,
    jenis_kelamin: DataTypes.ENUM('jantan', 'betina'),
    ras: DataTypes.STRING,
    deskripsi: DataTypes.TEXT,
    status_adopsi: DataTypes.ENUM('tersedia', 'diadopsi'),
    id_owner:{ 
      allowNull: false,
      type: DataTypes.INTEGER
    }
  }, {
    sequelize,
    modelName: 'hewan',
  });
  return hewan;
};