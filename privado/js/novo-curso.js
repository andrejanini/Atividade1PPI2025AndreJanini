const formulario = document.getElementById("form-novo-curso");

formulario.onsubmit = gravarCurso;

exibirTabelaCursos();

function gravarCurso(evento) {
    if(validarFormulario()) {
        const nome = document.getElementById("nome").value;
        const cargaHoraria = document.getElementById("cargaHoraria").value;
        const instrutor = document.getElementById("instrutor").value;
        const nivel = document.getElementById("nivel").value;
        const preco = document.getElementById("preco").value;
        const vagas = document.getElementById("vagas").value;
        const dataInicio = document.getElementById("dataInicio").value;
        const dataFim = document.getElementById("dataFim").value;

        fetch("http://localhost:4000/curso", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "nome": nome,
                "cargaHoraria": cargaHoraria,
                "instrutor": instrutor,
                "nivel": nivel,
                "preco": preco,
                "vagas": vagas,
                "dataInicio": dataInicio,
                "dataFim": dataFim
            })
        })
        .then((resposta) => { return resposta.json()})
        .then((dados) => {
            if(dados.status) {                
                prepararTela();
                exibirTabelaCursos();
            }
            alert(dados.mensagem);
        })
        .catch((erro) => {
            alert("Não foi possível gravar o curso:" + erro.message);
        })
    }
    evento.stopPropagation();
    evento.preventDefault();
}

function validarFormulario() {

    const formValidado = formulario.checkValidity();
    
    if (formValidado) {
        formulario.classList.remove("was-validated");
    }
    else{
        formulario.classList.add("was-validated");
    }

    return formValidado;
}

function excluirCurso(id) {
    if(confirm("Deseja realmente excluir esse curso (" + id + ")?")) {
        fetch("http://localhost:4000/curso/" + id, {method: "DELETE"})
        .then((resposta) => {
            if(resposta.ok) {
                return resposta.json();
            }            
        })
        .then((dados) => {
            if(dados.status) {
                exibirTabelaCursos();
            }
            alert(dados.mensagem);
        })
        .catch((erro) => {
            alert("Não foi possível excluir o curso:" + erro.message);
        })
    }    
} 

function exibirTabelaCursos() {
    const espacoTabela = document.getElementById('tabela');
    espacoTabela.innerHTML="";

    fetch("http://localhost:4000/curso", { method: "GET" })
    .then((resposta) => {
        if (resposta.ok) {
            return resposta.json();
        }
    })
    .then((dados) => {
        if(dados.status) {
            const tabela = document.createElement('table');
            tabela.className = 'table table-striped table-hover';

            const cabecalho = document.createElement('thead');
            cabecalho.innerHTML = `
                <tr>
                    <th>Nome</th>
                    <th>Carga Horária</th>
                    <th>Instrutor</th>
                    <th>Nível</th>
                    <th>Preço</th>
                    <th>Vagas</th>
                    <th>Data Início</th>
                    <th>Data Fim</th>
                    <th>Ações</th>
                </tr>`;
            tabela.appendChild(cabecalho); 

            const corpoTabela = document.createElement('tbody');
            for (const curso of dados.cursos) {
                const linha = document.createElement('tr');
                linha.innerHTML = `
                    <td>${curso.nome}</td>
                    <td>${curso.cargaHoraria}</td>
                    <td>${curso.instrutor}</td>
                    <td>${curso.nivel}</td>
                    <td>${curso.preco}</td>
                    <td>${curso.vagas}</td>
                    <td>${curso.dataInicio}</td>
                    <td>${curso.dataFim}</td>
                    <td>
                        <button type="button" class="btn btn-danger" onclick="prepararTela('${curso.nome}', '${curso.cargaHoraria}', '${curso.instrutor}', '${curso.nivel}', '${curso.preco}', '${curso.vagas}', '${curso.dataInicio}', '${curso.dataFim}', 'exclusao')">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash" viewBox="0 0 16 16">
                            <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/>
                            <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/>
                            </svg>
                        </button>
                        <button type="button" class="btn btn-warning" onclick="prepararTela('${curso.nome}', '${curso.cargaHoraria}', '${curso.instrutor}', '${curso.nivel}', '${curso.preco}', '${curso.vagas}', '${curso.dataInicio}', '${curso.dataFim}', 'atualizacao')">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pencil" viewBox="0 0 16 16">
                                <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325"/>
                            </svg>
                        </button>
                    </td>
                `;
                corpoTabela.appendChild(linha);
            }
            tabela.appendChild(corpoTabela);
            espacoTabela.appendChild(tabela);            
        }
    })
}

function prepararTela(nome="", cargaHoraria="", instrutor="", nivel="", preco="", vagas="", dataInicio="", dataFim="", acao="") {
    let botaoCadastrar = document.getElementById("btn-cadastrar-curso");
    let botaoAtualizar = document.getElementById("btn-atualizar");
    let botaoExcluir = document.getElementById("btn-excluir");

    document.getElementById("nome").value = nome;
    document.getElementById("cargaHoraria").value = cargaHoraria;
    document.getElementById("instrutor").value = instrutor;
    document.getElementById("nivel").value = nivel;
    document.getElementById("preco").value = preco;
    document.getElementById("vagas").value = vagas;
    document.getElementById("dataInicio").value = dataInicio;
    document.getElementById("dataFim").value = dataFim;

    if (acao === "exclusao") {
        botaoCadastrar.disabled = true;
        botaoAtualizar.disabled = true;
        botaoExcluir.disabled = false;
    }
    else if (acao === "atualizacao") {
        botaoCadastrar.disabled = true;
        botaoAtualizar.disabled = false;
        botaoExcluir.disabled = true;
    }
    else {
        botaoCadastrar.disabled = false;
        botaoAtualizar.disabled = true;
        botaoExcluir.disabled = true;
        limparFormulario();
    }
}

function limparFormulario() {
    document.getElementById("nome").value = "";
    document.getElementById("cargaHoraria").value = "";
    document.getElementById("instrutor").value = "";
    document.getElementById("nivel").value = "";
    document.getElementById("preco").value = "";
    document.getElementById("vagas").value = "";
    document.getElementById("dataInicio").value = "";
    document.getElementById("dataFim").value = "";
}