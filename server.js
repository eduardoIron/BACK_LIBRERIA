const express = require('express');
const cors = require('cors');
const fs = require('fs');
const logger = require('morgan');
//require('./libreria/models/index.js'); 
const {db} = require('./libreria/database/config.js');

class Server {
    constructor(){
        this.app = express();
        this.port = process.env.PORT;
        this.middlewares();
        this.conectarDB();
        this.routes();
    }

    async conectarDB(){
        try{
            await db.authenticate();
            console.log('Conexion exitosa con la base de datos');
            await db.sync(); 
            console.log('Tablas sincronizadas correctamente');

        }catch(error){
            console.log(error);
            throw new Error(error);
        }
    }

    middlewares(){
        this.app.use(cors());
        this.app.use(logger('dev'));
        this.app.set('port', this.port);

        this.app.use(express.json());

        this.app.use(express.static('public'));
    }

    routes(){
        this.app.use('/libreria', require('./routes/libreria.js'));
    }

    listen(){
        this.app.listen(this.port, () => {
            console.log('Servidor corriendo en el puerto', this.port);
        });
    }
}

module.exports = Server;