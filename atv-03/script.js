const classificarNumero = n1 => { //por ter só uma variavel, não preciso por parênteses
    if(n1>0){
        return 'Positivo'
    }else if(n1<0){
        return 'Negativo'
    }else{
        return 'Zero'
    }
} 

console.log(classificarNumero(-1))
console.log(classificarNumero(0))
console.log(classificarNumero(5))