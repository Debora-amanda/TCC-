const setBanco = (banco) => {
    localStorage.setItem('bd-enem', banco);
};

const getBanco = () => {
    return JSON.parse(localStorage.getItem('bd-enem')) ?? [];
};


const bancoTemp = (nome, borrachas, canetas, tempo, pontuacao) => {

    let banco = getBanco();

    let dados = {
        nomeJogador: nome,
        borrachasJogador: borrachas,
        canetasJogador: canetas,
        tempoJogador: tempo,
        pontuacaoJogador: pontuacao
    };

    banco.unshift(dados);

    setBanco(JSON.stringify(banco));
};

const limparBanco = () => {
    localStorage.removeItem('bd-enem');
};

export { setBanco, getBanco, bancoTemp, limparBanco };