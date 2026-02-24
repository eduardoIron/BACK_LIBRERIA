const {Router} = require('express');
const {insertarAdministrador} = require('../controllers/administrador');
const {validarJWT} = require('../middlewares/validarJWT');
const {login} = require ('../controllers/generaLogin.js');

const router = Router();
router.post('/login',login);

router.post('/insertarAdministrador',validarJWT, insertarAdministrador);

module.exports = router;