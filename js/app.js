function comprar (){
    let tipoIngresso = document.getElementById('tipo-ingresso').value;
    let quantidade = parseInt(document.getElementById('qtd').value);

    if (quantidade > 0){
        switch(tipoIngresso){
            case "pista":
                compraPista(quantidade);
                break;
            case "superior":
                compraSuperior(quantidade);
                break;
            case "inferior":
                compraInferior(quantidade);
                break;
        }
    }else{
        alert("Por favor, insira uma quantidade válida de ingressos.");
    }
}

function compraPista(quantidade){
    let quantidadePista = parseInt(document.getElementById('qtd-pista').textContent);
    if (quantidade <= quantidadePista){
        alert("Compra realizada com sucesso!");
        quantidadePista -= quantidade;
        document.getElementById('qtd-pista').textContent = quantidadePista;
    }
    else{
        alert("Quantidade indisponível. Temos apenas " + quantidadePista + " ingressos disponíveis para a pista.");
    }
}

function compraSuperior(quantidade){
    let quantidadeSuperior = parseInt(document.getElementById('qtd-superior').textContent);
    if (quantidade <= quantidadeSuperior){
        alert("Compra realizada com sucesso!");
        quantidadeSuperior -= quantidade;
        document.getElementById('qtd-superior').textContent = quantidadeSuperior;
    }
    else{
        alert("Quantidade indisponível. Temos apenas " + quantidadeSuperior + " ingressos disponíveis para o setor superior.");
    }
}

function compraInferior(quantidade){
    let quantidadeInferior = parseInt(document.getElementById('qtd-inferior').textContent);
    if (quantidade <= quantidadeInferior){
        alert("Compra realizada com sucesso!");
        quantidadeInferior -= quantidade;
        document.getElementById('qtd-inferior').textContent = quantidadeInferior;
    }
    else{
        alert("Quantidade indisponível. Temos apenas " + quantidadeInferior + " ingressos disponíveis para o setor inferior.");
    }
}