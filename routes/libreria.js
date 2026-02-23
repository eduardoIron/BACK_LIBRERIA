const {Router} = require('express');
const router = Router();

router.use('/administrador', require('../libreria/routes/administrador'))
module.exports = router;