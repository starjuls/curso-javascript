function resumo(...numeros){
    let tam = numeros.length
    let soma = 0
    for(let n of numeros){
        soma += n
    }
    let media = soma/tam

    console.log("A quantidade de números é: "+tam)
    console.log("A soma dos números é: "+soma)
    console.log("A média dos números é: "+media)
}

resumo(4,5,6)