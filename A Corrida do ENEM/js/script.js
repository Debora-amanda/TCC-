import * as conexoes from './conexao.js';
import * as modulos from './modulos.js';

const inputJogador = document.querySelector('#inputJogador');
const personagemSelecionado = localStorage.getItem('personagemSelecionado') || idPersonagem;
const modal = document.querySelector('#modal');
const modalLogin = document.querySelector('#modalLogin');
const modalGameOver = document.querySelector('#modalGameOver');
const modalVictory = document.querySelector('#modalVictory');
const modalRanking = document.querySelector('#modalRanking');
const cenario = document.querySelector('#cenario');
const sleep = document.querySelector('#sleep');
const txtSleep = document.querySelector('#txtSleep');
const txtNomeJogador = document.querySelector('#txtNomeJogador');
const txtTempo = document.querySelector('#txtTempo');
const txtBorrachas = document.querySelector('#txtBorrachas');
const txtCanetas = document.querySelector('#txtCanetas');
const imgLixo = document.querySelector('#imgLixo');
const imgCachorro = document.querySelector('#imgCachorro');
const imgBorrachas = document.querySelectorAll('#imgBorracha');
const imgCanetas = document.querySelectorAll('#imgCaneta');
const imgEstrada1 = document.querySelector('#imgEstrada1');
const imgEstrada2 = document.querySelector('#imgEstrada2');
const imgCalcada1a = document.querySelector('#imgCalcada1a');
const imgCalcada1b = document.querySelector('#imgCalcada1b');
const imgCalcada2a = document.querySelector('#imgCalcada2a');
const imgCalcada2b = document.querySelector('#imgCalcada2b');
const imgCenario1 = document.querySelector('#imgCenario1');
const imgCenario2 = document.querySelector('#imgCenario2');
const btnStart = document.querySelector('#btnStart');
const btnReiniciar = document.querySelectorAll('#btnReiniciar');
const btnZerarRanking = document.querySelectorAll('#btnZerarRanking');
const btnRanking = document.querySelector('#btnRanking');
const btnRankingVictory = document.querySelector('#btnRankingVictory');
const tabela = document.querySelector('#tabela');

let nomeJogador;
let idPersonagem = localStorage.getItem('personagemSelecionado') || idPersonagem;
let borrachasJogador = 0;
let canetasJogador = 0;
let tempoJogador = 0;
let pontuacaoJogador = 0;
let tempoTime;
let tempoMoverElementos;
let tempoPegarElementos;
let jogoAtivo = true;
let intervalosCenario = [];

const nomePersonagem = localStorage.getItem('personagemSelecionado') || idPersonagem;
const imgPersonagem = document.getElementById('imgPersonagem');
if (imgPersonagem)
    {
    imgPersonagem.src = `/images/personagens/card-${nomePersonagem}.gif`;
    }

function validarJogador({ target }) {
    if (target.value.length > 2) {
        btnStart.removeAttribute('disabled');

        nomeJogador = target.value.trim().toUpperCase();

        btnStart.addEventListener('click', start);

        document.addEventListener('keydown', ({ key }) => {
            if (key === 'Enter' && target.value.length > 2) {
                start();
            }
        });
    } else {
        btnStart.setAttribute('disabled', '');
    }
}

const iniciarJogo = () => {
    modulos.playSom('somAbertura');
    inputJogador.addEventListener('input', validarJogador);
};
iniciarJogo();

const start = () => {
    modulos.limparTexto();
    modulos.stopSom('somAbertura');
    modulos.playSom('somPrincipal');
    document.addEventListener('keydown', modulos.pular);

    modal.classList.remove('habilitar');
    modalLogin.classList.remove('active');

    txtNomeJogador.innerHTML = nomeJogador;

    sleep.classList.add('active');

    const tempoSleep = setInterval(() => {
        let cont = txtSleep.innerHTML;
        cont--;
        txtSleep.innerHTML = cont;
    }, 1000);

    setTimeout(() => {
        sleep.classList.remove('active');
        cenario.classList.add('start');

        clearInterval(tempoSleep);

        //Script de busca do personagem selecionado
        const nomePersonagem = localStorage.getItem('personagemSelecionado') || idPersonagem;        
        modulos.imgPersonagem.src = `/images/personagens/run-${nomePersonagem}.gif`;

        time();

        moverElementos(imgLixo);
        moverElementos(imgCachorro, 1.5);
        moverCenario(imgEstrada1, imgEstrada2, 4);
        moverCenario(imgCalcada1a, imgCalcada1b, 4);
        moverCenario(imgCalcada2a, imgCalcada2b, 4);
        moverCenario(imgCenario1, imgCenario2, 4);

        pegarElementos();

        controlePartida();
    }, 6000);
};

const time = () => {
    tempoTime = setInterval(() => {
        tempoJogador = txtTempo.innerHTML;
        tempoJogador++;
        txtTempo.innerHTML = tempoJogador;

        if (tempoJogador === 60) {
            victory();
            clearInterval(tempoTime);
        }
    }, 1000);
};

const moverElementos = (elemento, retardo = 0) => {
    tempoMoverElementos = setInterval(() => {
        if (tempoJogador <= 60) {
            elemento.style.animation = `mover-elementos 3s infinite linear ${retardo}s`;
        }
    }, 1);
};

const moverCenario = (elem1, elem2, velocidade = 2) => {
    let pos1 = 0;
    let pos2 = window.innerWidth;

    const intervalo = setInterval(() => {
        pos1 -= velocidade;
        pos2 -= velocidade;

        if (pos1 <= -window.innerWidth) {
            pos1 = window.innerWidth;
        }
        if (pos2 <= -window.innerWidth) {
            pos2 = window.innerWidth;
        }

        elem1.style.left = pos1 + "px";
        elem2.style.left = pos2 + "px";
    }, 10);

    intervalosCenario.push(intervalo);
};

const pegarElementos = () => {
    tempoPegarElementos = setInterval(() => {
        let posicaoPersonagemBottom = window.getComputedStyle(modulos.imgPersonagem).bottom.replace('px', '');

        imgBorrachas.forEach((item, index) => {
            let posicaoBorrachaLeft = item.offsetLeft;

            if (posicaoPersonagemBottom >= 170 && posicaoPersonagemBottom <= 250 && posicaoBorrachaLeft <= 150) {
                borrachasJogador++;

                txtBorrachas.innerHTML = borrachasJogador;

                item.style.display = 'none';

                modulos.playSom('somBorracha');

                setTimeout(() => {
                    item.style.display = 'block';
                }, 100);

            }
        });

        imgCanetas.forEach((item) => {
            let posicaoCanetaLeft = item.offsetLeft;
            if (posicaoPersonagemBottom >= 170 && posicaoPersonagemBottom <= 250 && posicaoCanetaLeft <= 150) {

                canetasJogador++;

                txtCanetas.innerHTML = canetasJogador;

                item.style.display = 'none';

                modulos.playSom('somBorracha');

                setTimeout(() => {
                    item.style.display = 'block';
                }, 100);
            }
        });
    }, 250);
};


const controlePartida = () => {
    const loopControlePartida = setInterval(() => {
        if (!jogoAtivo) {
            clearInterval(loopControlePartida);
            return;
        }

        const posicaoLixoLeft = imgLixo.offsetLeft;
        const posicaoCachorroLeft = imgCachorro.offsetLeft;
        const alturaPersonagem = modulos.imgPersonagem.offsetHeight;
        const posicaoPersonagemBottom = window.getComputedStyle(modulos.imgPersonagem).bottom.replace('px', '');

        if (posicaoLixoLeft <= 120 && posicaoLixoLeft >= 50 && posicaoPersonagemBottom <= 110) {
            imgLixo.style.animation = 'none';
            imgLixo.style.left = `${posicaoLixoLeft}px`;

            modulos.imgPersonagem.style.animation = 'none';
            modulos.imgPersonagem.style.bottom = `${posicaoPersonagemBottom}px`;

            const nomePersonagem = localStorage.getItem('personagemSelecionado') || idPersonagem;
            modulos.imgPersonagem.src = `/images/personagens/card-${nomePersonagem}.gif`;
            modulos.imgPersonagem.style.width = '200px';
            modulos.imgPersonagem.style.left = '30px';

            clearInterval(loopControlePartida);
            modulos.stopSom('somPrincipal');
            modulos.playSom('somPerdeu');

            setTimeout(() => {
                gameOver();
            }, 1500);

            encerrarJogo(loopControlePartida);
        }

        if (posicaoCachorroLeft <= 120 && posicaoCachorroLeft >= 50 && posicaoPersonagemBottom <= 110 && alturaPersonagem >= 100) {
            imgCachorro.style.animation = 'none';
            imgCachorro.style.left = `${posicaoCachorroLeft}px`;

            modulos.imgPersonagem.style.animation = 'none';
            modulos.imgPersonagem.style.bottom = `${posicaoPersonagemBottom}px`;

            const nomePersonagem = localStorage.getItem('personagemSelecionado') || idPersonagem;
            modulos.imgPersonagem.src = `/images/personagens/card-${nomePersonagem}.gif`;
            modulos.imgPersonagem.style.width = '200px';
            modulos.imgPersonagem.style.left = '70px';

            clearInterval(loopControlePartida);
            modulos.stopSom('somPrincipal');
            modulos.playSom('somPerdeu');

            setTimeout(() => {
                gameOver();
            }, 1500);

            encerrarJogo(loopControlePartida);
        }

    }, 10);
};

const calcularPontuacao = () => {
    pontuacaoJogador = (borrachasJogador * 2) + (canetasJogador * 5) + tempoJogador;
};

const gameOver = () => {
    modulos.playSom('somGameOver');

    clearInterval(tempoTime);
    clearInterval(tempoMoverElementos);
    clearInterval(tempoPegarElementos);

    calcularPontuacao();

    conexoes.bancoTemp(nomeJogador, borrachasJogador, canetasJogador, tempoJogador, pontuacaoJogador);

    modal.classList.add('habilitar');
    modalGameOver.classList.add('active');

    intervalosCenario.forEach(clearInterval);
    intervalosCenario = [];

    imgLixo.style.animationPlayState = 'paused';
    imgCachorro.style.animationPlayState = 'paused';

    imgBorrachas.forEach(m => m.style.animationPlayState = 'paused');
    imgCanetas.forEach(e => e.style.animationPlayState = 'paused');
};

const victory = () => {
    const distancia = window.innerWidth * 2;
    const velocidade = 750; // pixels por segundo
    const duracao = distancia / velocidade; // em segundos

    jogoAtivo = false;
    modulos.stopSom('somPrincipal');
    modulos.playSom('somVitoria');


    clearInterval(tempoTime);
    clearInterval(tempoMoverElementos);
    clearInterval(tempoPegarElementos);

    document.removeEventListener('keydown', modulos.pular);

    modulos.imgPersonagem.style.transition = `transform ${duracao}s linear`;
    modulos.imgPersonagem.style.transform = `translateX(${distancia}px)`;

    calcularPontuacao();

    conexoes.bancoTemp(nomeJogador, borrachasJogador, canetasJogador, tempoJogador, pontuacaoJogador);

    modal.classList.add('habilitar');
    modalVictory.classList.add('active');
};

const reiniciarPartida = () => {
    modulos.playSom('somAbertura');
    location.reload(true);
};
btnReiniciar.forEach((btn) => {
    btn.addEventListener('click', reiniciarPartida);
});

const telaRanking = () => {
    modalGameOver.classList.remove('active');
    modalVictory.classList.remove('active');
    modalRanking.classList.add('active');
    modulos.stopSom('somGameOver');
    modulos.playSom('somRanking');

    tabelaRanking();

};
btnRanking.addEventListener('click', telaRanking);
btnRankingVictory.addEventListener('click', telaRanking);

const tabelaRanking = () => {
    const classificacao = conexoes.getBanco().sort(colocacao).reverse();

    classificacao.forEach((item, index) => {
        let posicao = index + 1;
        let nome = item.nomeJogador;
        let borrachas = item.borrachasJogador;
        let canetas = item.canetasJogador;
        let tempo = item.tempoJogador;
        let pontuacao = item.pontuacaoJogador;

        criarTabela(posicao, nome, borrachas, canetas, tempo, pontuacao);
    });
};

const criarTabela = (posicao, nome, borrachas, canetas, tempo, pontuacao) => {
    const elementoHTML = document.createElement('tr');
    elementoHTML.classList.add('linha');
    elementoHTML.innerHTML = `
        <td class="coluna">${posicao}</td>
        <td class="coluna">${nome}</td>
        <td class="coluna">${borrachas}</td>
        <td class="coluna">${canetas}</td>
        <td class="coluna">${tempo}</td>
        <td class="coluna">${pontuacao}</td>
    `;

    tabela.appendChild(elementoHTML);
};


const colocacao = (a, b) => {
    if (a.pontuacaoJogador > b.pontuacaoJogador) {
        return 1;
    } else if (a.pontuacaoJogador < b.pontuacaoJogador) {
        return -1;
    } else {
        return 0;
    }
};

const encerrarJogo = (interval) => {
    clearInterval(interval);
    jogoAtivo = false;
};

const limparRanking = () => {
    conexoes.limparBanco();
    location.reload();
};
btnZerarRanking.forEach((btn) => {
    btn.addEventListener('click', limparRanking);
});
