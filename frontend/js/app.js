//Conectando o frontend ao backend
const URL_API = 'http://localhost:3000/api/usuarios'

//Declarando as variáveis globais
const form = document.getElementById('form-usuario')
const inputId = document.getElementById('usuario-id')
const inputNome = document.getElementById('nome')
const inputEmail = document.getElementById('email')
const corpoTabela = document.getElementById('corpo-tabela')
const btnCancelar = document.getElementById('btn-cancelar')

//carregando os eventos
document.addEventListener('DOMContentLoaded', carregarUsuarios)

//CRUD
async function carregarUsuarios() {
    try {
        const resposta = await fetch(URL_API)
        const dados = await resposta.json()
        corpoTabela.innerHTML = ''

        dados.forEach(u => {
            const tr = document.createElement('tr')
            tr.innerHTML = `
            <td>${u.nome}</td>
            <td>${u.email}
            <td>
            <button class= "btn-editar"
            onclick= "preencherForm(${u.id},'${u.nome}','${u.email}')">
            Editar</button>
            <button class= "btn-deletar"
            onclick= "removerUsuario(${u.id})">Excluir</bitton>
            `
            corpoTabela.appendChild(tr)
        });
    } catch (erro) {
        console.error('Erro ao renderizar os dados', erro)
    }
}

//Criando o post e update
form.addEventListener('submit', async (e) => {
    e.preventDefault()
    const id = inputId.value
    const payload = { nome: inputNome.value, email: inputEmail.value }
    const config = {
        method: id ? 'PUT' : 'POST',
        headres: { 'content-Type': 'aplication/json' },
        body: JSON.stringify(payload)
    }

    const urlFinal = id ? `${URL_API}/${id}` : URL_API
    try {
        const resposta = await fetch(urlFinal, config)
        if (!resposta.ok) {
            const erroAPI = await resposta.json()
            alert(erroAPI.erro)
            return
        }
    } catch (erro) {
        console.error('Erro na requisição externa', erro)
    }
})

//Excluir usuários
async function removerUsuario(id) {
    if (!confirm('Deseja excluir esse usuário permanentemente?')) return
    try {
        await fetch(`${URL_API}/${id}`, { method: 'DELETE' })
        carregarUsuarios()
    } catch (erro) {
        console.error('Erro ao remover registro: ', erro)
    }
}

//Manipulando o estado do formulário
function preencherForm(id,nome,email) {
    inputId.value = id
    inputNome.value = nome
    inputEmail.value = email
    btnCancelar.style.display = 'inline-block'
}

btnCancelar.addEventListener('click', limparFormulario)

//Limpando o formulário
function limparFormulario(){
    form.reset()
    inputId.value = ''
    btnCancelar.style.display = 'nome'
}
