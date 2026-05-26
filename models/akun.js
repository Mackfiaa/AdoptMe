'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class akun extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
        this.hasMany(models.user, { foreignKey: 'id_akun' });
        this.hasMany(models.owner, { foreignKey: 'id_akun' });
    }
  }
  akun.init({
    id_akun:{ 
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER
    },
    email: DataTypes.STRING,
    password: DataTypes.STRING,
    role: DataTypes.ENUM('user', 'owner')
  }, {
    sequelize,
    modelName: 'akun',
  });
  return akun;
};