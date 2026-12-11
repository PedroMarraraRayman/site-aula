const saudacaoVariavel = document.getElementById("saudacao")
const hora = new Date().getHours()

if (hora < 12) {
    saudacaoVariavel.textContent = "Bom dia! Que tal um espresso para começar?"
} else if(hora < 18) {
    saudacaoVariavel.textContent = "Boa tarde! Hora do cafezinho com bolo"
} else {
    saudacaoVariavel.textContent = "Boa noite! Um descafeinado para relaxar?"
}

// Seção 2

const frases = [
    "Primeiro o mundo, depois o Ricardo",
    "The Zombies are Coming",
    "RAYMAN LEGENDS RETOLD JOGO DO ANO!!!",
    "Eu tenho o High Ground",
    "Você está aí?"
]

// Definir o que acontece quando o botão é pressionado

const botaoFrase = document.getElementById("btn-frase")
const frase = document.getElementById("frase")

botaoFrase.addEventListener("click", function(){
    const numeroSorteado = Math.floor(Math.random()*frases.length)

    const fraseSorteada = frases[numeroSorteado]

    frase.textContent = fraseSorteada
})

let cafes = 0
const botaoMenos = document.getElementById("btn-menos")
const botaoMais = document.getElementById("btn-mais")
const numeroCafes = document.getElementById('numero-cafes')
const avisoCafes = document.getElementById("aviso-cafes")


function atualizarContador() {
    numeroCafes.textContent = cafes
    if (cafes == 0) {
        avisoCafes.textContent = "Ainda nenhum? Corre aqui!"
    } else if (cafes < 0){
        avisoCafes.textContent = "Café de anti-matéria? Já cedo?"
    } else if (cafes <= 3) {
        avisoCafes.textContent = "Na medida certa. Não exagera hein???"
    } else if (cafes <= 6) {
        avisoCafes.textContent = "Opa! Que tal um copo de água agora?!"
    }   else {
        avisoCafes.textContent = "Epa nenem, para aí"
    }
}

botaoMenos.addEventListener("click", function(){
    if (cafes > 0) cafes -= 1
    atualizarContador()
})
botaoMais.addEventListener("click", function(){
    cafes += 1
    atualizarContador()
})
// 04 - Mostrar e esconder elementos

const botaoSecreto = document.getElementById('btn-secreto')
const cardapioSecreto = document.getElementById('cardapio-secreto')

botaoSecreto.addEventListener("click", function() {
    // Adiciona e remove a classe escondido a div
    cardapioSecreto.classList.toggle("escondido")
})
/*Trocar imagens*/
const fotoBebida = document.getElementById("foto-bebida")
const botoesBebida = document.querySelectorAll(".btn-bebida")

console.log(fotoBebida)
console.log(botoesBebida)

botoesBebida.forEach(function(botaoClicado) {
        botaoClicado.addEventListener("click", function() {
        console.log(botaoClicado)
        const novaFoto = botaoClicado.getAttribute("data-foto")
        const novaDescricao = botaoClicado.getAttribute("data-descricao")
        console.log(novaFoto)
        console.log(novaDescricao)

        fotoBebida.setAttribute("src", novaFoto) 
        fotoBebida.setAttribute("alt", novaDescricao)   

        botoesBebida.forEach(function (outroBotao){
            outroBotao.classList.remove("ativo")
        })
        
        botaoClicado.classList.add("ativo")
    }
)
})

/*
06 - Formulário aí, de pedido aí, online aí
*/

const formPedido = document.getElementById("form-pedido")
const campoItem = document.getElementById("item-pedido")
const listaPedido = document.getElementById("lista-pedido")
const totalPedido = document.getElementById("total-pedido")

function atualizarTotal(){
    const quantidade = listaPedido.children.length

    if (quantidade === 0) {
        totalPedido.textContent = "Seu pedido está vazio"
    } else {
        totalPedido.textContent = "Itens no pedido: " + quantidade
    }
}

formPedido.addEventListener("submit", function (event){
    event.preventDefault()

    const textoDigitado = campoItem.value
    if (textoDigitado === ""){
        campoItem.focus()
        return
    }

    const item = document.createElement("li")
    item.textContent = textoDigitado

    const botaoRemover = document.createElement("button")
    botaoRemover.type = "button"
    botaoRemover.className = "btn-remover"
    botaoRemover.innerHTML = '<i class="bi bi-x-lg"></i>'
    item.appendChild(botaoRemover)

    botaoRemover.addEventListener("click", function (){
        item.remove()
        atualizarTotal()
    })

    listaPedido.appendChild(item)   

    campoItem.value = ""
    campoItem.focus()
    atualizarTotal();
})
