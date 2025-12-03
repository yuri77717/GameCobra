function jogar(){
    placar.desenhar();
    tela.desenhar();
    cobra.desenhar();
    ratinho.desenhar();
    cobra.mover();
if (ratinho.teveColisao(cobra)){
    placar.pontuaçao++;
    ratinho = new Ratinho([30])
}
if (cobra.vida >0 ){
    requestAnimationFrame(jogar)
}

else{
    placar.nomeJogo="Fim de Jogo"
    placar.desenhar()
}
}
let ratinho = new Ratinho([30]);
jogar();

document.addEventListener('keydown',(evento)=>{
    if (evento.key== '8') cobra.direcao='cima';
    if(evento.key== '6') cobra.direcao='direita';
    if(evento.key== '2') cobra.direcao= 'baixo';
    if(evento.key== '4') cobra.direcao= 'esquerda';

})
