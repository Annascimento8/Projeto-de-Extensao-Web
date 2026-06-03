const form = document.getElementById('user-form');
const userList = document.getElementById('user-list');

carregarUsuarios();

//capturar os dados do formulário
form.addEventListener('submit', e=>{
    e.preventDefault(); //evita recarregar o formulário (página)
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    console.log(nome);

    //chamar a função para cadastrar
    cadastrarUsuario(nome, email);
})

//função para requisitar a rota de cadastrar usuário na API
function cadastrarUsuario(nome, email){
    fetch('/api/users', { //rota parao servidor
        method: 'POST', //create
        headers: {'Content-Type':'application/json'}, //formato: JSON
        body: JSON.stringify({nome, email}) //STRING JSON
    })
    .then(()=>{ //usado para tratar a resposta da requisição
        form.reset();
        carregarUsuarios();
    })
}

function carregarUsuarios(){
    fetch('/api/users', {
        method: 'GET'
    })
    .then(res=> res.json())
    .then(data => {
        userList.innerHTML = '';
        data.forEach(user =>{
            const li = document.createElement('li');
            li.innerHTML = `${user.nome} - ${user.email}
            <button onclick="editarUsuario(${user.id})">Editar</button>
            <button onclick="excluirUsuario(${user.id})">Excluir</button>
            `
            userList.appendChild(li);
        })
    })
}

function excluirUsuario(id){
    const confirmacao = confirm('Tem certeza?');
    if(!confirmacao){
        return;
    }
    fetch(`/api/users/${id}`, {
        method: 'DELETE'
    })
    .then(() =>{
        carregarUsuarios();
    })
}

//criar a função para editar o usuário do banco
function editarUsuario(id) {
    const nome = prompt('Digite o novo nome:');
    const email = prompt('Digite o novo email:');
    fetch(`/api/users/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, email })
    })
    .then(() => {
        carregarUsuarios();
    })
}

//aplicar o CSS
