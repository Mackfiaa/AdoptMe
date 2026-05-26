'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class owner extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
        this.hasMany(models.hewan, { foreignKey: 'id_owner' });
        this.belongsTo(models.daerah, { foreignKey: 'id_daerah' });
        this.belongsTo(models.akun, { foreignKey: 'id_akun' });
    }
  }
  owner.init({
    id_owner:{ 
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER
    },
    nama_owner: DataTypes.STRING,
    tlp_owner: DataTypes.STRING,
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
    modelName: 'owner',
  });
  return owner;
};