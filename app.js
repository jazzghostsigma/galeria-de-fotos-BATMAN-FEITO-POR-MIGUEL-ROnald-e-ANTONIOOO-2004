
const botaoTrocarCor = document.getElementById('btn-trocar-cor');


if (botaoTrocarCor) {
    botaoTrocarCor.addEventListener('click', () => {
      
        document.body.classList.toggle('modo-alternativo');
    });
}




let listaImagens = document.querySelectorAll('.card-img');
let listaTitulos = document.querySelectorAll('.card-titulo');
let listaDescricoes = document.querySelectorAll('.card-desc');


if (listaTitulos.length > 0) {
    
 
    listaImagens[0].src = cardsGaleria[0].imagem;
    listaTitulos[0].innerText = cardsGaleria[0].titulo;
    listaDescricoes[0].innerText = cardsGaleria[0].descricao;

    listaImagens[1].src = cardsGaleria[1].imagem;
    listaTitulos[1].innerText = cardsGaleria[1].titulo;
    listaDescricoes[1].innerText = cardsGaleria[1].descricao;

    listaImagens[2].src = cardsGaleria[2].imagem;
    listaTitulos[2].innerText = cardsGaleria[2].titulo;
    listaDescricoes[2].innerText = cardsGaleria[2].descricao;


    listaImagens[3].src = cardsGaleria[3].imagem;
    listaTitulos[3].innerText = cardsGaleria[3].titulo;
    listaDescricoes[3].innerText = cardsGaleria[3].descricao;


    listaImagens[4].src = cardsGaleria[4].imagem;
    listaTitulos[4].innerText = cardsGaleria[4].titulo;
    listaDescricoes[4].innerText = cardsGaleria[4].descricao;
}