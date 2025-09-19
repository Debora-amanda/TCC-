const imgPersonagem = document.querySelector('#imgPersonagem');

const playSom = (elemento) => {
    const element = document.querySelector(`#${elemento}`);

    element.play();
};

const stopSom = (elemento) => {
    const element = document.querySelector(`#${elemento}`);

    element.pause();
};

const pular = (evento) => {
    if (evento.key === ' ' || code === 'Space' || keyCode === 32) {
        imgPersonagem.classList.add('pular');

        playSom('somPulo');

        setTimeout(() => {
            imgPersonagem.classList.remove('pular');
        }, 500);
    }
};

const limparTexto = () => {
    inputJogador.value = '';
    btnStart.setAttribute('disabled', '');
};

export { playSom, stopSom, pular, limparTexto, imgPersonagem };

