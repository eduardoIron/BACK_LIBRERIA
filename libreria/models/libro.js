const { DataTypes } = require('sequelize');
const {db} = require('../database/config.js');
const Material = require('./material');

const Libro = db.define('libro', {
    idMaterial:{
        type: DataTypes.INTEGER,
        primaryKey: true,
    },
    numeroAdquisicion:{
        type: DataTypes.INTEGER,

    },
    ISBN:{
        type:DataTypes.STRING,
    },
    tema:{
        type: DataTypes.STRING
    },
    edicion:{
        type:DataTypes.STRING,

    },
    // fechaCreacion: {
    //     type: DataTypes.DATE,
    // },
    // fechaActualizacion: {
    //     type: DataTypes.DATE,
    // },

},{
    freezeTableName: true,
    timestamps: true,
});


module.exports = Libro;