'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class user extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
        this.hasMany(models.transaksi, { foreignKey: 'id_user' });
        this.belongsTo(models.daerah, { foreignKey: 'id_daerah' });
        this.belongsTo(models.akun, { foreignKey: 'id_akun' });
    }
  }
  user.init({
    id_user:{ 
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER
    },
    nama_user: DataTypes.STRING,
    tlp_user: DataTypes.STRING,
    id_daerah:{ 
      allowNull: false,
      type: DataTypes.INTEGER
    },
    id_akun:{ 
      allowNull: false,
      type: DataTypes.INTEGER
    }
  }, {
    sequelize,
    modelName: 'user',
  });
  return user;
};