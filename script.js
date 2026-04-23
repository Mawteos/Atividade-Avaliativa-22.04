function verProduto(){
let tinta = document.getElementById("produtos").value

switch(tinta){
    case "branco": {
        document.getElementById("nome").innerHTML = "Tinta Branca"
        document.getElementById("descricao").innerHTML = "Tinta lavavel de cor branca"
        document.getElementById("preco").innerHTML = "R$ 100,00"
        document.getElementById("imagem").src = "img/1.jpg"
        break
    }

    case "preto": {
        document.getElementById("nome").innerHTML = "Tinta Preta"
        document.getElementById("descricao").innerHTML = "Tinta lavavel de cor preta"
        document.getElementById("preco").innerHTML = "R$ 120,00"
        document.getElementById("imagem").src = "img/2.jpg"
        break
    }

    case "azul": {
        document.getElementById("nome").innerHTML = "Tinta Azul"
        document.getElementById("descricao").innerHTML = "Tinta lavavel de cor azul"
        document.getElementById("preco").innerHTML = "R$ 150,00"
        document.getElementById("imagem").src = "img/3.jpg"
        break
    }

    case "vermelho": {
        document.getElementById("nome").innerHTML = "Tinta Vermelha"
        document.getElementById("descricao").innerHTML = "Tinta lavavel de cor vermelha"
        document.getElementById("preco").innerHTML = "R$ 90,00"
        document.getElementById("imagem").src = "img/4.jpg"
        break
    }

    case "amarelo": {
        document.getElementById("nome").innerHTML = "Tinta Amarela"
        document.getElementById("descricao").innerHTML = "Tinta lavavel de cor amarela"
        document.getElementById("preco").innerHTML = "R$ 80,00"
        document.getElementById("imagem").src = "img/5.jpg"
        break
    }

    case "cinza": {
        document.getElementById("nome").innerHTML = "Tinta Cinza"
        document.getElementById("descricao").innerHTML = "Tinta lavavel de cor cinza"
        document.getElementById("preco").innerHTML = "R$ 200,00"
        document.getElementById("imagem").src = "img/6.jpg"
        break
    }

    case "verde": {
        document.getElementById("nome").innerHTML = "Tinta Verde"
        document.getElementById("descricao").innerHTML = "Tinta lavavel de cor Verde"
        document.getElementById("preco").innerHTML = "R$ 130,00"
        document.getElementById("imagem").src = "img/7.jpg"
        break
    }

    case "rosa": {
        document.getElementById("nome").innerHTML = "Tinta Rosa"
        document.getElementById("descricao").innerHTML = "Tinta lavavel de cor Rosa"
        document.getElementById("preco").innerHTML = "R$ 50,00"
        document.getElementById("imagem").src = "img/8.jpg"
    }
    break
}
}

function limpar() {
    document.getElementById("produtos").value = ""
    document.getElementById("nome").innerHTML = ""
    document.getElementById("descricao").innerHTML = ""
    document.getElementById("preco").innerHTML = ""
    document.getElementById("imagem").src = "img/carregando.gif"

}
