const random = Math.round(Math.random() * 10);

for (let tries = 3; tries > 0; tries--) {
  const guessString = prompt("Skriv en gissning:");
  const guess = Number.parseInt(guessString);
  if (Number.isNaN(guess)) {
    console.log(`${guessString} är ej ett nummer. Försök igen.`);
    tries++;
  }

  if (guess === random) {
    console.log(`${guess} är rätt svar! Grattis!`);
    break;
  } else if (tries - 1 <= 0) {
    console.log(
      `${guess} är fel. Du hittade inte svaret. Numret var ${random}.`,
    );
  } else {
    console.log(`${guess} är fel. Försök igen. ${tries - 1} försök kvar.`);
  }
}
