const {DataTypes} = require('sequelize');
const {db} = require('../database/config.js');
const Libro = require('./libro.js');
const Tesis = require('./tesis.js');
const Copia = require('./copia.js');
const Prestamo = require('./prestamo.js');
const Multa = require('./multa.js');
const Material_Autor = require('./material_autor.js');

const Material = db.define('material',{
    idMaterial: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    titulo:{
        type: DataTypes.STRING
    },
    colocacion:{
        type: DataTypes.STRING
    },
    ubicacion:{
        type: DataTypes.STRING
    },
    // fechaCreacion: {
    //     type: DataTypes.DATE,
    // },
    // fechaActualizacion: {
    //     type: DataTypes.DATE,
    // },
},
{
    freezeTableName:true,
    timestamp: true,
});
Material.hasMany(Material_Autor, {foreignKey: 'idMaterial'});
Material_Autor.belongsTo(Material, {foreignKey: 'idMaterial'});

Material.hasOne(Libro,{foreignkey:'idMaterial'});
Libro.belongsTo(Material,{foreignkey: 'idMaterial'});

Material.hasOne(Tesis,{foreignkey:'idMaterial'});
Tesis.belongsTo(Material,{foreignkey: 'idMaterial'});

Material.hasMany(Copia,{foreignkey:'idMaterial'});
Copia.belongsTo(Material,{foreignkey: 'idMaterial'});

Material.hasOne(Prestamo,{foreignkey: 'idMaterial'});
Prestamo.belongsTo(Material, {foreignkey: 'idMaterial'});

Material.hasOne(Multa,{foreignkey: 'idMaterial'});
Multa.belongsTo(Material, {foreignkey: 'idMaterial'});



module.exports = Material;