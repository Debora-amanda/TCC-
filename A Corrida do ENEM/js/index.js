const personagens = document.querySelectorAll('.personagem');
const button = document.getElementById('btnReset');

personagens.forEach(personagem => {
    personagem.addEventListener('mouseenter', () => {
        const personagemSelecionado = document.querySelector('.selecionado');

        // Se não houver personagem selecionado, atualiza a visualização
        if (!personagemSelecionado) {
            const imagemPersonagemGrande = document.querySelector('.personagem-grande');
            const idPersonagem = personagem.attributes.id.value;
            imagemPersonagemGrande.src = `/images/personagens/card-${idPersonagem}.gif`;

            const nomePersonagem = document.getElementById('nome-do-personagem');
            nomePersonagem.innerText = personagem.getAttribute('data-name');

            const descricaoPersonagem = document.getElementById("descricao-personagem");
            descricaoPersonagem.innerText = personagem.getAttribute('data-description');
        }
    });

    personagem.addEventListener('click', () => {
        const personagemSelecionado = document.querySelector('.selecionado');

        // Se o personagem clicado for diferente do selecionado
        if (personagem !== personagemSelecionado) {
            // Remove a seleção do personagem atualmente selecionado
            if (personagemSelecionado) {
                personagemSelecionado.classList.remove('selecionado');
            }

            // Adiciona a classe 'selecionado' ao novo personagem
            personagem.classList.add('selecionado');

            // Atualiza a imagem do personagem grande
            const imagemPersonagemGrande = document.querySelector('.personagem-grande');
            const idPersonagem = personagem.attributes.id.value;
            imagemPersonagemGrande.src = `/images/personagens/card-${idPersonagem}.gif`;

            // Atualiza o nome do personagem
            const nomePersonagem = document.getElementById('nome-do-personagem');
            nomePersonagem.innerText = personagem.getAttribute('data-name');

            // Atualiza a descrição do personagem
            const descricaoPersonagem = document.getElementById("descricao-personagem");
            descricaoPersonagem.innerText = personagem.getAttribute('data-description');

            //Salvar o personagem selecionado
            localStorage.setItem('personagemSelecionado', idPersonagem);
        }
    });
});



//Essa parte cria um evento pro botão ao clicar, como fizemos pra seleção, e remove o 'selecionado' da identificação do personagem. - Carlos - 18/10/2024
btnReset.addEventListener('click', () => {
    const personagemSelecionado = document.querySelector('.selecionado');
    
    
    if (personagemSelecionado) {
        personagemSelecionado.classList.remove('selecionado');
    }

    
});