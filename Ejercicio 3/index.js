let operation = prompt("Ingrese que quiere realizar: suma, resta, multiplicacion, division")
let number1 = Number(prompt("ingrese el primer numero "))
let number2 = Number(prompt("ingrese el segundo numero"))
function arimeticOperation(numberOne, numberTwo, op) {
    switch (op) {
        case "suma":
            let suma = numberOne + numberTwo
            console.log("El resultado de la suma es: ", suma)
            break;
        case "resta":
            let resta = numberOne - numberTwo
            console.log("El resultado de la resta es: ", resta)
            break;
        case "multiplicacion":
            let multiplicacion= numberOne * numberTwo
            console.log("El resultado de la multiplicacion es: ", multiplicacion)
            break;
        case "division":
            let division = numberOne / numberTwo
            console.log("El resultado de la division es: ", division)
            break;
        default:
            break;
    }
}
arimeticOperation(number1, number2, operation)

 