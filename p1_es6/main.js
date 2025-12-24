// Crea una arrow function con parámetros por defecto a = 10 y b = 5, que muestre por consola la suma, y ejecútala sin parámetros, con uno y con dos.
const sum = (a = 10, b = 5) => {
  console.log(a + b);
};

// 1.1 Ejecuta esta función sin pasar ningún parametro
sum();          // 15  -> usa a=10 y b=5

// 1.2 Ejecuta esta función pasando un solo parametro
sum(20);        // 25  -> usa a=20 y b=5

// 1.3 Ejecuta esta función pasando dos parametros
sum(3, 7);      // 10  -> usa a=3 y b=7
