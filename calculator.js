const expression = prompt("Skriv ett uttryck:");

let firstNumber = undefined;
let operator = undefined;
let secondNumber = undefined;
let error = undefined;

for (let i = 0; i < expression.length; i++) {
  const char = expression.charAt(i);
  const maybeNumber = Number.parseInt(char);
  if (!Number.isNaN(maybeNumber)) {
    if (firstNumber === undefined) {
      firstNumber = maybeNumber;
    } else if (secondNumber === undefined) {
      secondNumber = maybeNumber;
    } else {
      error = "Fler än två siffor angavs";
      break;
    }
  } else {
    if (char === "+" || char === "-" || char === "*" || char === "/") {
      operator = char;
    } else if (char !== " ") {
      error = "Uttrycket får endast innehålla två siffor och en operatör.";
      break;
    }
  }
}

if (
  firstNumber === undefined ||
  operator === undefined ||
  secondNumber === undefined ||
  error !== undefined
) {
  if (error !== undefined) {
    console.log(error);
  } else {
    console.log("Uttrycket har fel syntax");
  }
} else {
  let result = undefined;
  if (operator === "+") {
    result = firstNumber + secondNumber;
  } else if (operator === "-") {
    result = firstNumber - secondNumber;
  } else if (operator === "*") {
    result = firstNumber * secondNumber;
  } else if (operator === "/") {
    result = firstNumber / secondNumber;
  }

  console.log(`${firstNumber} ${operator} ${secondNumber} = ${result}`);
}
