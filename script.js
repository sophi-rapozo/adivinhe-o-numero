let numeroSecreto;
let contagemTentativas;
const maximo = 100;

const input = document.getElementById('chuteInput');
const botaoChutar = document.getElementById('botaoChutar');
const botaoReiniciar = document.getElementById('botaoReiniciar');
const mensagem = document.getElementById('mensagem');
const contagemDisplay = document.getElementById('tentativasContagem');

function iniciarJogo() {
    numeroSecreto = Math.floor(Math.random() * maximo) + 1;
    contagemTentativas = 0;
    
    input.value = '';
    input.disabled = false;
    botaoChutar.disabled = false;
    mensagem.textContent = 'Inicie o jogo chutando um número!';
    contagemDisplay.textContent = 'Tentativas: 0';
    botaoReiniciar.classList.add('hidden');
}

function verificarChute() {
    const chute = parseInt(input.value);

    if (isNaN(chute) || chute < 1 || chute > 100) {
        mensagem.textContent = 'Por favor, digite um número válido entre 1 e 100.';
        return;
    }

    contagemTentativas++;
    contagemDisplay.textContent = `Tentativas: ${contagemTentativas}`;

    if (chute === numeroSecreto) {
        mensagem.textContent = `Parabéns! Você acertou o número ${numeroSecreto} em ${contagemTentativas} tentativas!`;
        input.disabled = true;
        botaoChutar.disabled = true;
        botaoReiniciar.classList.remove('hidden');

    } else if (chute < numeroSecreto) {
        mensagem.textContent = 'O número secreto é MAIOR. Tente novamente.';
        input.value = '';
        
    } else {
        mensagem.textContent = 'O número secreto é MENOR. Tente novamente.';
        input.value = '';
    }
}

botaoChutar.addEventListener('click', verificarChute);
botaoReiniciar.addEventListener('click', iniciarJogo);

iniciarJogo();
