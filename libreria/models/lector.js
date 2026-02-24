const {DataTypes} = require('sequelize');
const {db} = require('../database/config.js');
const Prestamo = require('./prestamo.js');
const Multa = require('./multa.js');

const Lector = db.define('lector',{
    idLector: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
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
    tipoLector:{
        type: DataTypes.CHAR,
    },
    nombre:{
        type:DataTypes.STRING,
    },
    direccion:{
        type:DataTypes.STRING,
    },
    celular:{
        type: DataTypes.STRING,
    },
    estado:{
        type: DataTypes.CHAR,
    },
    fechaRegistro:{
        type: DataTypes.DATEONLY,
    },
    fechaVencimiento:{
        type: DataTypes.DATEONLY,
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

Lector.hasMany(Prestamo,{foreignkey: 'idLector'});
Prestamo.belongsTo(Lector, {foreignkey: 'idLector'});

Lector.hasMany(Multa,{foreignkey: 'idLector'});
Multa.belongsTo(Lector, {foreignkey: 'idLector'});

module.exports = Lector;