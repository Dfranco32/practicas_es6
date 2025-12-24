// Usa findArrayIndex para obtener el índice y elimina el elemento con splice, devolviendo el array.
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

function removeItem(array, text) {
  const index = findArrayIndex(array, text);

  if (index !== -1) {
    array.splice(index, 1);
  }

  return array;
}

// Ejemplos:
let characters1 = [...mainCharacters];
console.log(removeItem(characters1, "Han Solo")); // elimina "Han Solo"

let characters2 = [...mainCharacters];
console.log(removeItem(characters2, "Luke")); // elimina "Luke"

let characters3 = [...mainCharacters];
console.log(removeItem(characters3, "Yoda")); // no existe, devuelve el array igual
