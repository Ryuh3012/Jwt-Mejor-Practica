import express from 'express';

import userRouter from "./src/routers/UserRoute.mjs";
import publicRouter from "./src/routers/publicRoute.mjs";


const app = express()
const port = process.env.port || 2000

//Permisos para Formularios
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static('public'))

//Rutas
app.use('/api/v1/users', userRouter)
app.use(publicRouter)


app.listen(port, () => console.log(`Puerto: ${port}`))