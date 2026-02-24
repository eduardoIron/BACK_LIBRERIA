const {DataTypes} = require('sequelize');
const {db} = require ('../database/config.js');

const Multa = db.define('multa', {
    idMulta:{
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
    fechaMulta:{
        type: DataTypes.DATEONLY,
    },
    diasRetrazo:{
        type: DataTypes.DATEONLY,
    },
    monto:{
        type: DataTypes.INTEGER,
    },
    estado:{
        type: DataTypes.STRING,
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

module.exports = Multa;