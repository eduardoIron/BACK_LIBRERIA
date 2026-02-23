const { DataTypes } = require('sequelize');
const { db } = require('../database/config');


const Material_Autor = db.define('material_autor', {

  idMaterial_Autor: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  idMaterial: {
    type: DataTypes.INTEGER,
  },
  idAutor: {
    type: DataTypes.INTEGER,
  },
  fechaCreacion: {
        type: DataTypes.DATE,
    },
    fechaActualizacion: {
        type: DataTypes.DATE,
    },
},
{
  freezeTableName: true,
  timestamps: false,
});

module.exports = Material_Autor;