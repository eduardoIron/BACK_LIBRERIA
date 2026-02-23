const {db} = require('../database/config');
const Administrador = require('../models/administrador');
const Bitacora = require('../models/bitacora');
const bcryptjs = require("bcryptjs");
const {rules, definido} = require ("../helpers/funciones.js");

const insertarAdministrador = async (req, res) => {
    const{usernameAdmin, correo, pass, nombre, rolAdmin} = req.body;
    const {username, rol} = req.usuario;
    const salt = bcryptjs.genSaltSync(10);

    //const username = "AdminPrueba";
    //const rol ="Administrador";
    
    if(rol != 'Administrador') return res.status(401).send({replyCode: 401, replyText:'No tienes permisos para realizar esta accion'});
    if(!(definido(usernameAdmin))) return res.status(400).send({replyCode: 400, replyText:'Nombre de usuario no valido'});
    if(!(definido(pass)) || !(rules.password.test(pass))) return res.status(400).send({replyCode: 400, replyText: 'La contraseña debe contener una letra mayúscula, un carácter numérico, un carácter especial y debe de ser de 8 a 15 caracteres'});
    if(!(definido(correo)) || !(rules.correo.test(correo))) return res.status(400).send({replyCode: 400, replyText: 'Correo electrónico no válido'});

    try{
        let administradorRegistrado = await Administrador.findOne({ where: { correo } });
        if(administradorRegistrado) return res.status(400).send({replyCode: 400, replyText: 'El correo ya está registrado como administrador'});

        await db.transaction(async(t)=>{
            const administrador = await Administrador.create({
                username: usernameAdmin,
                correo: correo,
                pass: bcryptjs.hashSync(pass, salt),
                nombre: nombre,
                rol: rolAdmin
            }, {transaction:t});

            await Bitacora.create({
                accion: `El administrador ${username} registro al administrador ${usernameAdmin}`,
            },{transaction: t});
            return res.status(200).send({replyCode: 200, replyText: 'Administrador registrado correctamente', idAdministrador: administrador.idAdministrador});

        
        })
    }catch(error){
        return res.status(500).send({replyCode: 500, replyText: 'Internal server error'+error.message});
    }

}
module.exports = {
    insertarAdministrador
}