const {DataTypes} = require('sequelize');
const {db} = require('../database/config.js');

const Prestamo = db.define('prestamo',{
    idPrestamo:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    idLector:{
        type: DataTypes.INTEGER,
    },
    idMaterial:{
        type: DataTypes.INTEGER,
    },
    numCopia:{
        type: DataTypes.INTEGER,
    },
    fechaPrestamo:{
        type: DataTypes.DATEONLY,
    },
    fechaVencimiento:{
        type: DataTypes.DATEONLY,
    },
    conteoRenovacion: {
        type: DataTypes.INTEGER,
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

module.exports = Prestamo;