// 6.1 Dado el siguiente array, usa .find() para econtrar el número 100.
const numbers = [32, 21, 63, 95, 100, 67, 43];

const foundNumber = numbers.find(number => number === 100);
console.log(foundNumber); // 100

// 6.2 Dado el siguiente array, usa .find() para econtrar la pelicula del año 2010.
const movies = [
  { title: 'Madagascar', stars: 4.5, date: 2015 },
  { title: 'Origen', stars: 5, date: 2010 },
  { title: 'Your Name', stars: 5, date: 2016 }
];

const movie2010 = movies.find(movie => movie.date === 2010);
console.log(movie2010); // { title: 'Origen', stars: 5, date: 2010 }

// 6.3 Dado el siguiente javascript, usa .find() para econtrar el alien 'Cucushumushu' y la mutación 'Porompompero' y fusiónalos con spread.
const aliens = [
  { name: 'Zalamero', planet: 'Eden', age: 4029 },
  { name: 'Paktu', planet: 'Andromeda', age: 32 },
  { name: 'Cucushumushu', planet: 'Marte', age: 503021 }
];
const mutations = [
  {
    name: 'Porompompero',
    description: 'Hace que el alien pueda adquirir la habilidad de tocar el tambor'
  },
  {
    name: 'Fly me to the moon',
    description: 'Permite volar, solo y exclusivamente a la luna'
  },
  {
    name: 'Andando que es gerundio',
    description: 'Invoca a un señor mayor como Personal Trainer'
  }
];

const targetAlien = aliens.find(alien => alien.name === 'Cucushumushu');
const targetMutation = mutations.find(mutation => mutation.name === 'Porompompero');

const fusedAlien = {
  ...targetAlien,
  mutation: targetMutation
};

console.log(fusedAlien);
/*
{
  name: 'Cucushumushu',
  planet: 'Marte',
  age: 503021,
  mutation: {
    name: 'Porompompero',
    description: 'Hace que el alien pueda adquirir la habilidad de tocar el tambor'
  }
}
*/

