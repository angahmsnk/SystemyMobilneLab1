import {add, subtract, multiply, divide} from "./calc.js";

const age = 83;
const year = 1994;
const a = 10;
const b = 20;
const c = 30;
const d = 40;
const e = 50;
const f = 0.5;
const g = 0.644;
const h = 1233.213;
const i = 23123.122;
const j = 96.43;

const str = "Foo";
const str2 = 'bar';
//year = 20; nie przypisujemy ponownie wartości do constów

const bool1 = true;
const bool2 = false; 
const bool3 = true;
const bool4 = false;
const bool5 = true;

// console.log(age, " | " , year);
// console.log(age + " | " + year);
// console.log(`My age is ${age}`);
// console.log(str, str2);

const name1 = "Kamil";
const name2 = "Janusz";
const name3 = "Radek";
const name4 = "Ania";
const name5 = "Julian";

console.log(name1 === "Kamil");

console.log(add(d, e));
console.log(subtract(b, c));
console.log(multiply(a, b));
console.log(divide(a, e));