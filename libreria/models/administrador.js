const {DataTypes} = require('sequelize');
const {db} = require('../database/config.js');

const Administrador = db.define('administrador', {
    idAdministrador:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    username:{
        type: DataTypes.STRING,
    },
    correo:{
        type: DataTypes.STRING,
    },
    pass:{
        type: DataTypes.STRING,
    },
    nombre:{
        type: DataTypes.STRING,
    },
    auth:{
        type: DataTypes.STRING,
    },
    rol:{
        type: DataTypes.CHAR,
    },
    estatus:{
        type: DataTypes.CHAR,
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

module.exports = Administrador;
