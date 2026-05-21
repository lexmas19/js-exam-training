// შექმენით ფუნქცია calculateAverage და ცვლადები: scoreA, scoreB, scoreC.
// მიანიჭეთ სამივე ცვლადს რიცხვითი მნიშვნელობები.
// გამოთვალეთ საშუალო ქულა ფორმულით (scoreA + scoreB + scoreC) / 3.
// დაბეჭდეთ კონსოლში ტექსტი: Average is: ....

function calculateAverage(scoreA, scoreB, scoreC) {
  return (scoreA + scoreB + scoreC) / 3;
}
let scoreA = 47;
let scoreB = 73;
let scoreC = 29;

let average = calculateAverage(scoreA, scoreB, scoreC);

console.log("average is: " + average);
