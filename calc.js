const x = 30;
const y = 20;

export const add = (x,y) => x + y;
export const subtract = (x,y) => x - y;
export const multiply = (x,y) => x * y;
export const divide = (x,y) => y === 0 ? 0 : x / y;

// console.log(`x = ${x} || y = ${y}`);
// console.log(`Dodawanie: ${add(x,y)}`);
// console.log(`Odejmowanie: ${subtract(x,y)}`);
// console.log(`Mnożenie: ${multiply(x,y)}`);
// console.log(`Dzielenie: ${divide(x,y)}`);