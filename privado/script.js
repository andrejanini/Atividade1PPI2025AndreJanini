document.addEventListener('DOMContentLoaded', function() {
    const precosPorCurso = {
        'java-deep-dive': 1000,
        'mastering-ia': 700,
        'microservices': 300,
        'data-lab': 1000,
        'big-data-ecosystem': 800,
        'big-data-science': 700,
        'ai-no-code': 600,
        'chatbots': 750,
        'cyber-security': 650,
        'docker-kubernetes': 850
    }        
    
    const nomePagina = window.location.pathname.split('/').pop().replace('.html', '');
    const precoPorVaga = precosPorCurso[nomePagina] || 1000;
    const vagasDisponiveis = 40;
    
    const quantidadeInput = document.getElementById('quantidade-vagas');
    const valorTotalElement = document.getElementById('valor-total');
    const mensagemElement = document.getElementById('mensagem-vagas');

    function atualizarValorTotal() {
        let quantidade = parseInt(quantidadeInput.value);

        if (isNaN(quantidade) || quantidade < 0) {
            quantidade = 0;
            quantidadeInput.value = 0;
        }
        
        if (quantidade > vagasDisponiveis) {
            quantidade = vagasDisponiveis;
            quantidadeInput.value = vagasDisponiveis;
            mensagemElement.textContent = `Limite de ${vagasDisponiveis} vagas atingido!`;
        } else {
            mensagemElement.textContent = '';
        }

        const valorTotal = quantidade * precoPorVaga;

        valorTotalElement.textContent = valorTotal.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });
        
        console.log('Quantidade:', quantidade, 'Valor Total:', valorTotal);
    }

    quantidadeInput.addEventListener('input', atualizarValorTotal);
    quantidadeInput.addEventListener('change', atualizarValorTotal);

    atualizarValorTotal();
});
