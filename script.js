
let esquerda = 0
let direita = 0
let seg = 0
let timerRodando = false
setInterval(() => {
    if(timerRodando == true){
        seg++

    }

    document.getElementById('cronometro').innerHTML = seg
},1000)

function incrementaresquerda(){
    esquerda++
    document.getElementById('valor-esq').innerHTML = esquerda

}

function decrementaresquerda(){
    esquerda--
    document.getElementById('valor-esq').innerHTML = esquerda
}

function incrementardireita(){
    direita++
    document.getElementById('valor-dir').innerHTML = direita
}

function decrementardireita(){
    direita--
    document.getElementById('valor-dir').innerHTML = direita
}

function resetar(){
    esquerda = 0
    direita = 0
    seg = 0 
    document.getElementById('cronometro').innerHTML = seg
    document.getElementById('valor-dir').innerHTML = direita
    document.getElementById('valor-esq').innerHTML = esquerda

}
function acionarCronometro(){
    timerRodando = !timerRodando
    if(timerRodando == true){
        document.getElementById('bt-play').innerText = 'pause'
}else{
        document.getElementById('bt-play').innerText = 'play'
    
}
}