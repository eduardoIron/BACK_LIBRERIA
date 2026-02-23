const {DataTypes} = require('sequelize');
const {db} = require('../database/config.js');

const Bitacora = db.define('define', {
    idBitacora:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    accion:{
        type: DataTypes.STRING,
    },
    fechaCreacion: {
        type: DataTypes.DATE,
    },
    fechaActualizacion: {
        type: DataTypes.DATE,
    },
},{
    freezeTableName: true,
    timestamps: false,
}); 

module.exports = Bitacora; 