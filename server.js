// Importar o modulo do Express
const express = require('express')

// Importar o arquivo das rotas do usuario
const userRoutes = require('./src/routes/userRoutes')

// Criar uma aplicação express
const app = express()

// Definir para que o express analise o JSON no corpo das requisições
app.use(express.json())

// Definir a porta que o servidor ira funcionar
const porta = 8000

// Rota de teste da API
app.get('/api', (req, res) => {
    res.send('API de Usuários está funcionando')
})


// Configurando as rotas de usuario
app.use('/api/users', userRoutes)


// Iniciar o servidor 
app.listen(porta, () => {
    console.log(`Servidor rodando em http://localhost:${porta}`)
})
