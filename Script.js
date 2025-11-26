document.addEventListener('DOMContentLoaded', () => {
    const opcoesSection = document.querySelector('.opcoes');
    const resultadosSection = document.querySelector('.resultados');
    const resultadosLista = document.getElementById('resultados-lista');
    const buttons = opcoesSection.querySelectorAll('button');

    const OPCOES_VALIDAS = ['JavaScript', 'Python', 'Java', 'C#'];
    const STORAGE_KEY = 'enqueteVotos';

    // Função para inicializar ou obter os votos do localStorage
    const getVotos = () => {
        const votosString = localStorage.getItem(STORAGE_KEY);
        if (votosString) {
            try {
                const votos = JSON.parse(votosString);
                // Garante que todas as opções válidas estão no objeto, mesmo que com 0 votos
                const votosCompletos = {};
                OPCOES_VALIDAS.forEach(opcao => {
                    votosCompletos[opcao] = votos[opcao] || 0;
                });
                return votosCompletos;
            } catch (e) {
                console.error("Erro ao parsear votos do localStorage:", e);
            }
        }
        // Inicializa os votos se não existirem ou se houver erro de parse
        const votosIniciais = {};
        OPCOES_VALIDAS.forEach(opcao => {
            votosIniciais[opcao] = 0;
        });
        return votosIniciais;
    };

    // Função para salvar os votos no localStorage
    const saveVotos = (votos) => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(votos));
    };

    // Função para buscar e exibir os resultados
    const exibirResultados = () => {
        const votos = getVotos();

        // Limpa a lista de resultados
        resultadosLista.innerHTML = '';

        // Calcula o total de votos para porcentagem
        const totalVotos = Object.values(votos).reduce((sum, count) => sum + count, 0);

        // Cria e adiciona os itens de resultado
        for (const [opcao, count] of Object.entries(votos)) {
            const porcentagem = totalVotos > 0 ? ((count / totalVotos) * 100).toFixed(1) : 0;
            const item = document.createElement('div');
            item.classList.add('resultados-item');
            item.innerHTML = `
                <span>${opcao}</span>
                <span>${count} votos (${porcentagem}%)</span>
            `;
            resultadosLista.appendChild(item);
        }

        // Garante que as opções de voto e os resultados estejam visíveis
        opcoesSection.style.display = 'block'; // Mantém as opções visíveis
        resultadosSection.style.display = 'block'; // Mostra os resultados
    };

    // Adiciona o listener de clique para cada botão
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const opcao = button.getAttribute('data-opcao');

            if (OPCOES_VALIDAS.includes(opcao)) {
                // 1. Obtém os votos atuais
                const votos = getVotos();

                // 2. Incrementa o voto
                votos[opcao] = (votos[opcao] || 0) + 1;

                // 3. Salva os votos
                saveVotos(votos);

                // 4. Exibe os resultados atualizados
                exibirResultados();
            } else {
                console.error('Opção de voto inválida:', opcao);
            }
        });
    });

    // Exibe os resultados iniciais ao carregar a página
    exibirResultados();
});
