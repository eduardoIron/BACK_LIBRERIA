const Administrador = require ('../models/administrador.js');
const {db} = require ('../database/config.js');
const Bitacora = require('../models/bitacora');
const bcryptjs = require('bcryptjs');
const {
    rules,
    definido,
} = require("../helpers/funciones");
const {generarJWT} = require("../helpers/generarJWT.js");
const {default: axios} = require("axios");

const login = async (req, res) =>{
    const { tipoUsuario } = req.body;
    if (!definido(tipoUsuario))
    return res
      .status(400)
      .send({ replyCode: 400, replyText: "El tipo de usuario es necesario" });
    
      try{
        if (tipoUsuario === "Administrador") {
        const { username, pass } = req.body;
        //Validacion de usuario y contraseña vacíos
        if (!definido(username))
            return res.status(400).send({
            replyCode: 400,
            replyText: "El nombre de usuario del administrador es necesario",
            });
        if (!definido(pass))
            return res.status(400).send({
            replyCode: 400,
            replyText:
                "La contraseña debe contener una letra mayúscula, un carácter numérico, un carácter especial y debe de ser de 8 a 15 caracteres",
            });

        let administrador = await Administrador.findOne({ where: { username } });
        if (!administrador) {
            await Bitacora.create({
            accion: `Acceso al sistema denegado, nombre de usuario incorrecto: ${username}`,
            });
            return res.status(400).send({
            replyCode: 400,
            replyText: "Usuario / Contraseña incorrectos",
            });
        }
        const validPassword = bcryptjs.compareSync(
            pass,
            administrador.pass
        );
        if (!validPassword) {
            await Bitacora.create({
            accion: `El usuario ${username} intentó acceder al sistema, contraseña incorrecta`,
            });
            return res.status(400).send({
            replyCode: 400,
            replyText: "Usuario / Contraseña incorrectos",
            });
        }
        if (administrador.estatus != "A") {
            await Bitacora.create({
            accion: `Acceso al sistema denegado, administrador ${username} inactivo`,
            });
            return res
            .status(400)
            .send({ replyCode: 400, replyText: "Administrador inactivo" });
        }

        const token = await generarJWT(
            {
            idAdministrador: administrador.idAdministrador,
            tipoUsuario: "A",
            rol: administrador.rol,
            },
            process.env.SECRETEORPRIVATEKEY
        );

        const data = {
            token,
            tipoUsuario: "A",
            rol: administrador.rol,
        };

        await Bitacora.create({
            accion: `El administrador ${username} ingresó al sistema`,
        });

        return res.status(200).send({ replyCode: 200, data });
        }

      }catch(error){

      }
}