const {Router} = require('express');
const {insertarAdministrador} = require('../controllers/administrador');
const {validarJWT} = require('../middlewares/validarJWT');

const router = Router();
router.post('/insertarAdministrador',validarJWT, insertarAdministrador);

module.exports = router;