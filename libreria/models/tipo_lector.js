const {DataTypes} = require('sequelize');
const {db} = require('../database/config.js');
const Lector = require('./lector.js');
const Tipo_Lector = db.define('tipo_lector', {
    tipoLector:{
        type: DataTypes.STRING,
        primarykey: true,
        validate:{
            isIn: [['Estudiante', 'Profesor', 'Investigador']]
        }
    },
    limiteMaterial:{
        type: DataTypes.INTEGER,
    },
    diasPrestamo:{
        type: Data.INTEGER,
    },
    renovacionesPermitidas:{
        type: DataTypes.INTEGER,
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

Tipo_Lector.hasOne(Lector, {foreignkey:'tipoLector'});
Lector.belongsTo(Tipo_Lector,{foreignkey: 'tipoLector'});


module.exports = Tipo_Lector;