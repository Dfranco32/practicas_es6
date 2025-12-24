// Crea una función llamada swap que reciba un array y dos índices y devuelva el array intercambiando esos dos elementos.
const fantasticFour = [
  "La antorcha humana",
  "Mr. Fantástico",
  "La mujer invisible",
  "La cosa",
];

function swap(array, index1, index2) {
  const temp = array[index1];
  array[index1] = array[index2];
  array[index2] = temp;

  return array;
}

// Ejemplos:
console.log(swap([...fantasticFour], 0, 3));
// ["La cosa", "Mr. Fantástico", "La mujer invisible", "La antorcha humana"]

console.log(swap([...fantasticFour], 1, 2));
// ["La antorcha humana", "La mujer invisible", "Mr. Fantástico", "La cosa"]
