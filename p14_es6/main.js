// Crea una función llamada rollDice() que reciba el número de caras del dado y devuelva un número aleatorio entre 1 y ese máximo.
function rollDice(sides) {
  return Math.floor(Math.random() * sides) + 1;
}

// Ejemplos de uso:
console.log(rollDice(6));  // dado de 6 caras → número entre 1 y 6
console.log(rollDice(20)); // dado de 20 caras → número entre 1 y 20
