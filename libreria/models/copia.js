const {DataTypes} = require ('sequelize');
const {db} = require ('../database/config.js');
const Prestamo = require('./prestamo.js');


const Copia = db.define('copia', {
    idMaterial: {
        type: DataTypes.INTEGER,
        primaryKey: true,
    },
    numCopia:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    estado:{
        type: DataTypes.STRING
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

Copia.hasOne(Prestamo,{foreignkey: 'numCopia'});
Prestamo.belongsTo(Copia, {foreignkey: 'numCopia'});

module.exports = Copia;