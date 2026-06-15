const formulario = document.getElementById('formulario');

formulario.addEventListener('submit', (e) => {
    e.preventDefault();

    const idade = document.getElementById('idade').value;
    const cidade = document.getElementById('cidade').value;
    const violencia = document.getElementById('violencia').value;
    const descricao = document.getElementById('descricao').value;

    const riscoSelecionado =
        document.querySelector('input[name="risco"]:checked');

    if (!idade || !cidade || !violencia || !riscoSelecionado) {
        document.getElementById('mensagem').innerText =
            'Preencha todos os campos obrigatórios.';
        return;
    }

    const dados = {
        idade,
        cidade,
        tipoViolencia: violencia,
        descricao,
        riscoImediato: riscoSelecionado.value
    };

    console.log(dados);

    document.getElementById('mensagem').innerText =
        'Dados prontos para envio!';

    formulario.reset();
});
