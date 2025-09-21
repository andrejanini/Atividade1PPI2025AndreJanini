export default function verificarAutenticacao(requisicao, resposta, proximo) {

    if (requisicao?.session?.autenticado) {
        proximo();
    }
    else {
        requisicao.session.urlDesino = requisicao.originalUrl;
        resposta.redirect('/login.html');
    }
}