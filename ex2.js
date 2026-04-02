let highTemperature = [30, 31, 29, 28, 32];
let lowTemperature = [25, 24, 26, 27, 23];

// 1. Highest temperature
let maxTemperature = highTemperature[0];

for (let i = 0; i < highTemperature.length; i++) {
  if (maxTemperature < highTemperature[i]) {
    maxTemperature = highTemperature[i];
  }
}

console.log(`The first high temperature is ${maxTemperature}`);

// 2. Lowest temperature
let minTemperature = lowTemperature[0];

for (let i = 0; i < lowTemperature.length; i++) {
  if (minTemperature > lowTemperature[i]) {
    minTemperature = lowTemperature[i];
  }
}

console.log(`The last low temperature is ${minTemperature}`);

//3. The average high temperature
let sumHighTemperature = 0;

for (let i = 0; i < highTemperature.length; i++) {
  sumHighTemperature += highTemperature[i];
}
console.log(
  `The average high temperature from the data set is ${sumHighTemperature / highTemperature.length}.`,
);

// 4. The average low temperature
let sumLowTemperature = 0;

for (let i = 0; i < lowTemperature.length; i++) {
  sumLowTemperature += lowTemperature[i];
}
console.log(
  `The average high temperature from the data set is ${sumLowTemperature / lowTemperature.length}.`,
);

// Question 5 & 6

function sortData(arr) {
  let tmp;
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[i]) {
        tmp = arr[i];
        arr[i] = arr[j];
        arr[j] = tmp;
      }
    }
  }
}

function medianOfData(arr) {
  sortData(arr);
  let n = arr.length;
  let midIndex = Math.floor(n / 2);

  if (n % 2 !== 0) {
    return arr[midIndex];
  } else {
    let middleVal1 = arr[midIndex];
    let middleVal2 = arr[midIndex - 1];
    return (middleVal1 + middleVal2) / 2;
  }
}

console.log(
  `The median high temperature from the data set is ${medianOfData(highTemperature)}`,
);

console.log(
  `The median low temperature from the data set is ${medianOfData(lowTemperature)}`,
);
