// 1º passo - importar o express
const express = require('express')

// 2º passo - criar um router e importar o controller do usuário
const router = express.Router()
const userController = require('../controller/userController')

// 3º passo - Criar as rotas dos usuários
router.get('/list', userController.getAllUsers)

// Criando a rota que irá obter os dados do usuario por ID
router.get('/:id', userController.getUserById)

// Criando uma rota que irá criar um novo usuario
router.post('/', userController.createUser)

// Criando uma rota que ira deletar um usuario
router.delete('/:id', userController.deleteUser)

// Criando uma rota que edita um usuário
router.put('/', userController.updateUser)


module.exports = router