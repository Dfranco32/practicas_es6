// Crea una función llamada findArrayIndex que reciba un array de textos y un texto y devuelva la posición del texto en el array.
const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];

function findArrayIndex(array, text) {
  return array.indexOf(text);
}

// Ejemplos:
console.log(findArrayIndex(mainCharacters, "Luke"));      // 0
console.log(findArrayIndex(mainCharacters, "Leia"));      // 1
console.log(findArrayIndex(mainCharacters, "Han Solo"));  // 2
console.log(findArrayIndex(mainCharacters, "Rey"));       // 4
console.log(findArrayIndex(mainCharacters, "Yoda"));      // -1 (no está en el array)
