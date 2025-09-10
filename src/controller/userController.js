// 1º Passo - importar o userModel
const userModel = require('../model/userModel')

// Função do controller que lista os usuários
const getAllUsers = (req, res) => {
    // Chamando a função findAll do model
    const users = userModel.findAll()

    // Devolver uma resposta para o cliente 
    res.status(200).json(users)

}

// Função do controller que obtem um usuario por ID
const getUserById = (req, res) => {

    // Pegando o ID que foi enviado na requisição
    const id = parseInt(req.params.id)

    // Chamar o metodo findById do userModel
    const user = userModel.findById(id)

    if(user){
        // Responder com status code 200(sucesso) e devolver os dados do usuario em formato Json
        res.status(200).json(user)
    } else{
        res.status(404).json({mensagem: 'Usuário não encontrado!'})
    }
    
}

// Função do controlador que cria um novo usuario
const createUser = (req, res) => { 

    // Pegando os dados que foram enviados pelo body da requisição
    const {name, email} = req.body

    // Validar se os valores foram enviados
    if(!name || !email){
        return res.status(400).json({mensagem: 'Nome e email são obrigatorios'})
    } else{
        const newUser = userModel.create({name, email})
        res.status(201).json(newUser)
    }
}

// Função do controlador que deleta um usuario
const deleteUser = (req, res) => {

    // Pegando o ID que foi enviado na requisição
    const id = parseInt(req.params.id)

    // Excluir o usuário e retornar
    const deletedUser = userModel.deleteUser(id)

    if(deleteUser){
        res.status(200).json(deletedUser)
    } else{
        res.status(400).json({mensagem: 'Informe o id do usuario corretamente'})
    }
}

// Método do controlador para editar um usuário
const updateUser = (req, res) => {
    
    // 1º passo - pegar os dados que foram enviados pelo Body (corpo) da requisição
    const {id, name, email} = req.body

    // Validar se foi enviado o id
    if(!id){
        return res.status(400).json({mensagem: 'O ID do usuário é obrigatorio'})
    } else{
        const dataUser = userModel.updateUser({id, name, email})
        res.status(200).json(dataUser)
    }
}

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    deleteUser,
    updateUser
}