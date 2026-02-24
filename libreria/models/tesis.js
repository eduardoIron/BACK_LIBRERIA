const {DataTypes} = require('sequelize');
const {db} = require('../database/config.js');


const Tesis = db.define('tesis', {
    idMaterial:{
        type: DataTypes.INTEGER,
        primaryKey: true
    },
    idTesis:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
    },
    carrera:{
        type:DataTypes.STRING
    },
    yearPublicacion:{
        type: DataTypes.INTEGER
    },
    idDirector:{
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


module.exports = Tesis;