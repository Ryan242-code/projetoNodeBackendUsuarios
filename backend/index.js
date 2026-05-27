require('dotenv').config()
const express = require('express')
const cors = require('cors')
const rotasUsuarios = require('./routes')

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

//Definindo o prefixo /api para as rotas
app.use('/api', rotasUsuarios)

//Executando servidor web
app.listen(PORT, () => {
    console.log(`Servidor backend rodando na porta ${PORT}`)
})