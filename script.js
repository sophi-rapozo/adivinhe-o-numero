// Variáveis do Jogo
let numeroSecreto;
let contagemTentativas;
const maximo = 100;

// Referências aos elementos HTML
const input = document.getElementById('chuteInput');
const botaoChutar = document.getElementById('botaoChutar');
const botaoReiniciar = document.getElementById('botaoReiniciar');
const mensagem = document.getElementById('mensagem');
const contagemDisplay = document.getElementById('tentativasContagem');

// Função para iniciar ou reiniciar o jogo
function iniciarJogo() {
    // 1. Gera um novo número secreto entre 1 e 100
    numeroSecreto = Math.floor(Math.random() * maximo) + 1;
    contagemTentativas = 0;
    
    // 2. Reseta a interface
    input.value = '';
    input.disabled = false;
    botaoChutar.disabled = false;
    mensagem.textContent = 'Inicie o jogo chutando um número!';
    contagemDisplay.textContent = 'Tentativas: 0';
    botaoReiniciar.classList.add('hidden'); // Esconde o botão Reiniciar
    console.log("Número secreto gerado: " + numeroSecreto); // Para testar no console
}

// Função principal que processa o chute do usuário
function verificarChute() {
    // Pega o valor do input e o converte para número
    const chute = parseInt(input.value);

    // Validação básica
    if (isNaN(chute) || chute < 1 || chute > 100) {
        mensagem.textContent = 'Por favor, digite um número válido entre 1 e 100.';
        return; // Sai da função se for inválido
    }

    // Incrementa e atualiza a contagem
    contagemTentativas++;
    contagemDisplay.textContent = `Tentativas: ${contagemTentativas}`;

    // Lógica do Jogo
    if (chute === numeroSecreto) {
        // Acertou!
        mensagem.textContent = `Parabéns! Você acertou o número ${numeroSecreto} em ${contagemTentativas} tentativas!`;
        input.disabled = true;
        botaoChutar.disabled = true;
        botaoReiniciar.classList.remove('hidden'); // Mostra o botão Reiniciar

    } else if (chute < numeroSecreto) {
        // Chute baixo
        mensagem.textContent = 'O número secreto é MAIOR. Tente novamente.';
        input.value = ''; // Limpa o input
        
    } else {
        // Chute alto
        mensagem.textContent = 'O número secreto é MENOR. Tente novamente.';
        input.value = ''; // Limpa o input
    }
}

// Adiciona os Event Listeners (O que acontece quando algo é clicado)
botaoChutar.addEventListener('click', verificarChute);
botaoReiniciar.addEventListener('click', iniciarJogo);

// Inicia o jogo quando a página carrega
iniciarJogo();
