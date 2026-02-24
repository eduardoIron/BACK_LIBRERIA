const { DataTypes } = require('sequelize');
const {db} = require('../database/config.js');
const { Tesis } = require('./tesis');

const Tesis_Director = db.define('tesis_director', {
    idDirector: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre:{
        type: DataTypes.STRING,
    },
    gradoAcademico: {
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

Tesis_Director.hasMany(Tesis, {foreignkey:'idDirector'});
Tesis.belongsTo(Tesis_Director,{foreignkey:'idDirector'});

module.exports = Tesis_Director;
