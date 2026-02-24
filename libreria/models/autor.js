const {DataTypes} = require('sequelize');
const {db} = require('../database/config.js');
const Material_Autor = require('./material_autor.js');
const Autor = db.define('autor',{
    idAutor:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre:{
        type: DataTypes.STRING,
    },
    nacionalidad:{
        type: DataTypes.STRING,
    },
    // fechaCreacion: {
    //     type: DataTypes.DATE,
    // },
    // fechaActualizacion: {
    //     type: DataTypes.DATE,
    // },
},
{
    freezeTablesName: true,
    timestamps: true
});
Autor.hasMany(Material_Autor, {foreignKey: 'idAutor'});
Material_Autor.belongsTo(Autor, {foreignKey: 'idAutor'});

module.exports = Autor;