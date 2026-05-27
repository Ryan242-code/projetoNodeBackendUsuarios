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