const {response, request} = require('express');
const jwt = require('jsonwebtoken');
const Administrador = require('../models/administrador');
const Lector = require('../models/lector');

const validarJWT = async(req = request, res = response, next) =>{
    const token = req.header('x-token');
    if(!token) return res.status(401).send({replyCode: 401, replyText: 'Acceso denegado'});

    try{
        const data = jwt.verify(token, process.env.SECRETORPRIVATEKEY);
        if(data.tipoUsuario == 'A'){
            
            req.usuario = await Administrador.findByPk(data.idAdministrador)
            if(!req.usuario) return res.status(401).send({replyCode: 401, replyText: 'Administrador no encontrado'});

        }else if(data.tipoUsuario == 'AC' || data.tipoUsuario == 'P' || data.tipoUsuario == 'I'){

            req.usuario = await Lector.findByPk(data.idLector)
            if(!req.usuario) return res.status(401).send({replyCode: 401, replyText: 'Lector no encontrado'});
        }else{
            return res.status(401).send({replyCode: 401, replyText: 'Usuario no encontrado'});
        }
        req.usuario.tipoUsuario = data.tipoUsuario
        next();
    }catch(error){
        return res.status(401).send({replyCode: 401, replyText: 'Acceso denegado'});
    }
}

const verificarAcceso = async (req = request, res = response, next) =>{
    const token = req.header('x-token');
    const {tipoUsuario} = req.body
    if(!token) return res.status(401).send({replyCode: 401, replyText:'false'});
    try{
        const data = jwt.verify(token, process.env.SECRETORPRIVATEKEY);
        if(!data) return res.status(401).send({replyCode: 401, replyText:'false'});
        (data.tipoUsuario !== tipoUsuario) ? res.status(401).send({replyCode: 401, replyText:'false'}) : res.status(200).send({replyCode: 200, replyText:'true'});
    }catch(error){
        return res.status(401).send({replyCode: 401, replyText: 'false'});
    }  
}

module.exports = {
    validarJWT,
    verificarAcceso,
}