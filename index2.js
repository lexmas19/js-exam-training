// შექმენით ცვლადები temperature და hasWind.
// If/Else-ით დაბეჭდეთ:
// Too cold თუ temperature < 5
// Windy day თუ ტემპერატურა >= 5 და hasWind === true
// Good weather სხვა შემთხვევაში
let temperature = 7;
let hasWind = true;

if (temperature < 5) {
  console.log("Too cold");
} else if (temperature >= 5 && hasWind === true) {
  console.log("Windy day");
} else {
  console.log("Good weather");
}
for (let i = 50; i >= 30; i--) {
  console.log(i);
}

// მოცემულია მასივი:
// const animals = ["cat", "elephant", "dog", "giraffe", "fox", "dolphin", "lion"];
// for...of ციკლით შექმენით ახალი მასივი, სადაც იქნება მხოლოდ ის სიტყვები, რომელთა სიგრძე 4-ზე მეტია.

const animals = ["cat", "elephant", "dog", "giraffe", "fox", "dolphin", "lion"];

const longWords = [];

for (const animal of animals) {
  if (animal.length > 4) {
    longWords.push(animal);
  }
}

console.log(longWords);

// ახალ მასივს დაუმატეთ ელემენტი შუაში splice()-ით.

animals.splice(4, 0, "tiger");

console.log(animals);

// მოცემულია: const points = [3, 17, 22, 9, 31, 14, 28, 5]; filter()-ით მიიღეთ 10-დან 25-მდე რიცხვები.

const points = [3, 17, 22, 9, 31, 14, 28, 5];

const filteredPoints = points.filter((point) => point >= 10 && point <= 25);

console.log(filteredPoints);

// მოცემულია ორი მასივი:
// const left = [2, 8, 2, -1, 7];
// const right = [7, 3, -1, 12, 5];
// გააერთიანეთ, ამოიღეთ დუბლიკატები (Set), დაალაგეთ ზრდადობით და დაბეჭდეთ.

// const left = [2, 8, 2, -1, 7];
// const right = [7, 3, -1, 12, 5];

// // მასივების გაერთიანება
// const merged = [...left, ...right];

// // დუბლიკატების წაშლა და დალაგება
// const sortedUnique = [...new Set(merged)].sort((a, b) => a - b);

// console.log(sortedUnique);

// სხვა გზა

// const left = [2, 8, 2, -1, 7];
// const right = [7, 3, -1, 12, 5];

// const result = left.concat(right);

// const unique = Array.from(new Set(result));

// unique.sort(function (a, b) {
//   return a - b;
// });

// console.log(unique);

// Date გამოყენებით დაბეჭდეთ მიმდინარე კვირის დღე და საათი.const now = new Date();

// კვირის დღე (0 = Sunday, 6 = Saturday)
const day = new Date();
console.log(day.getDate());

console.log(day.getHours());
