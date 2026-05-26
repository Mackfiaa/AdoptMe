'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class daerah extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
        this.hasMany(models.user, { foreignKey: 'id_daerah' });
        this.hasMany(models.owner, { foreignKey: 'id_daerah' });
    }
  }
  daerah.init({
    id_daerah:{ 
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER
    },
    nama_kota: DataTypes.STRING,
    provinsi: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'daerah',
  });
  return daerah;
};