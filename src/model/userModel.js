// Simulação de um banco de dados em memória
let users = [
    {id: 1, name: 'Alice', email: 'alice@gmail.com'},
    {id: 2, name: 'Roberto', email: 'roberto@gmail.com'},
    {id: 3, name: 'Josué', email: 'alice@gmail.com'}
]

// Funções que irão simular integração com o banco de dados 

// Função que lista todos os usuários (Comando Select)
const findAll = () => {
    return users
}

// Função que busca um usuário por ID (Comando Select * from usuarios where id = 1)
const findById = (id) => {
    return users.find(user => user.id === id)
}

// Função para adicionar um novo usuário (Comando Insert)
const create = (newUser) => {
    // Gerando o id do proximo item (usuário)
    const newId = users.length > 0 ? users[users.length - 1].id + 1 : 1

    // Criando um novo usuário com o id novo
    const userWhithId = {id: newId, ...newUser}

    // Adicionar o userWhithId no array users
    users.push(userWhithId)

    // Retornar o usuário cadastrado 
    return userWhithId

}

// Função para deletar um usuário
const deleteUser = (id) => {

    // Descobrir o index do elemento para excluir
    const index = users.findIndex(user => user.id === id )

    if(index !== -1 ){
        const [deletedUser] = users.splice(index, 1)
        return deletedUser
    }

    return null
}

// Função para atualizar dados de um usuario
const updateUser = (dataUser) => {
    // Descobrir o index do elemento para excluir
    const index = users.findIndex(user => user.id === dataUser.id )

    // Alterando os dados
    users[index] = dataUser

    return users[index]

}


module.exports = {
    findAll,
    findById,
    create,
    deleteUser,
    updateUser
}