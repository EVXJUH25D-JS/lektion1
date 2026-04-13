// Samma som System.out.println
console.log("Hello, World!");

/*
Kommentarer
på
flera
rader
*/

// Variabler
// Datatyper
// Operatörer
// Typkonvertering, casting, template literals
// If-satser
// Loopar

// Variabler: const, let
let favoriteFood = "Tacos"; // Dynamic typing vs Static typing
favoriteFood = 8;

// En variabel som inte kan ändras
// Föredra att använda const när möjligt, för det hjälper
// utvecklare att förstå hur variabeln kan användas
// Exempelvis är det enklare att debugga om vet att varibeln aldrig
// kommer att ändras
const favoriteMovie = "Avengers";

// Datatyper:
// - String ("Dubbel quotes", 'Enkel quotes fungerar också')
// - Number (1.0, 5, -389238973, 0.000524)
// - Boolean (true, false)
// - Object ({})
// - Array ([1, 2, 3])
// - undefined (undefined)
// - null (null)

let undefinedVariable;
console.log(undefinedVariable);

// Operatörer
// Addition, subtraktion, division, multiplikation, modulus
let sum = 3 + 4 - (((8 / 1) * 4) % 2);

// Lika med, inte lika med, större än, mindre än
const greater = 3 > sum;
const lesser = 3 < sum;
const notSameIncludeType = sum !== 8; // Ekvivalent med == i Java
const sameIgnoreType = 8 == "8"; // Jämför bara värde, ignorerar typen
console.log(sameIgnoreType);

// AND, OR, NOT
const and = greater && lesser;
const or = greater || lesser;
const not = !greater;

// String concatenation
const greeting = "Hej " + favoriteFood + ", hur mår du!";
// Template literal
const greeting2 = `Hej ${favoriteFood}, hur mår du`;

const numberString = "4789";
const number = Number.parseInt(numberString);
console.log(numberString, number);
const badNumberString = "fdhjksl";
const nan = Number.parseInt(badNumberString);

if (Number.isNaN(nan)) {
  console.log(`${badNumberString} is not a number!`);
}

// Number -> Sträng: "" + 3
// String -> Boolean: value === "true"

// If-satser
if (greeting === "Hej") {
} else if (greater > 4) {
} else {
}

let counter = 0;
while (counter < 10) {
  console.log(counter);
  counter++;
}

for (let i = 5; i < 10; i += 2) {
  console.log(i);
}

// for (let person of people) {}
