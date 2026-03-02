'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class muebles extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  muebles.init({
    nombre: DataTypes.STRING,
    tipo: DataTypes.STRING,
    costo: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'muebles',
  });
  return muebles;
};