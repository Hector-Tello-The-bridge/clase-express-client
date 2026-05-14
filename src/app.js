const express = require('express');
require('dotenv').config()

const app = express();

const port = process.env.PORT || 3000;


app.use(express.static(__dirname + "/public"))

app.set('view engine', 'ejs')
app.set("views", __dirname + "/views");




app.get('/', (req, res) => {
    res.render('index', {
        titulo: "Este es el título del index desde el render"

    })
})


app.get('/servicios', (req, res) => {



    res.render('servicios', {
        titulo: "Este es el título del servicios desde el render",

        servicios: [
            {
                id: 1,
                nombre: 'Servicio 1',
                descripcion: "Esta es la descripción del servicio 1"
            },
            {
                id: 2,
                nombre: 'Servicio 2',
                descripcion: "Esta es la descripción del servicio 2"
            },
            {
                id: 3,
                nombre: 'Servicio 3',
                descripcion: "Esta es la descripción del servicio 3"
            },
            {
                id: 4,
                nombre: 'Servicio 4',
                descripcion: "Esta es la descripción del servicio 4"
            },
            {
                id: 1,
                nombre: 'Servicio 1',
                descripcion: "Esta es la descripción del servicio 1"
            }
        ]
    })
})


app.get('/usuarios', async (req, res) => {

    const response = await fetch('https://jsonplaceholder.typicode.com/users')
    const usuarios = await response.json()

    res.render('usuarios', {
        titulo: "Este es el título de usuaios desde el render",
        usuarios


    })
})





app.listen(port, () => {
    console.log('servidor por el puerto', port)
})
