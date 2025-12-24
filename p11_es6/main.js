// Cuenta cuántas veces ha sido cada sonido agregado como favorito por los usuarios usando for...of y for...in.
const users = [
  {
    name: "Alberto",
    favoritesSounds: {
      waves: { format: "mp3", volume: 50 },
      rain: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 },
    },
  },
  {
    name: "Antonio",
    favoritesSounds: {
      waves: { format: "mp3", volume: 30 },
      shower: { format: "ogg", volume: 55 },
      train: { format: "mp3", volume: 60 },
    },
  },
  {
    name: "Pedro",
    favoritesSounds: {
      shower: { format: "mp3", volume: 50 },
      train: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 },
    },
  },
  {
    name: "Cristina",
    favoritesSounds: {
      waves: { format: "mp3", volume: 67 },
      wind: { format: "ogg", volume: 35 },
      firecamp: { format: "mp3", volume: 60 },
    },
  },
];

const soundCounts = {};

for (const user of users) {
  for (const soundName in user.favoritesSounds) {
    if (!soundCounts[soundName]) {
      soundCounts[soundName] = 1;
    } else {
      soundCounts[soundName]++;
    }
  }
}

console.log(soundCounts);
// Ejemplo de salida:
// {
//   waves: 3,
//   rain: 1,
//   firecamp: 3,
//   shower: 2,
//   train: 2,
//   wind: 1
// }
