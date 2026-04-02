var weatherForecast = [
  {
    day: "Today",
    temperature: {
      high: 55,
      low: 32,
    },
    conditions: "sunny",
    astronomy: {
      sunrise: "7:43 AM",
      sunset: "5:09 PM",
    },
  },
  {
    day: "Saturday",
    temperature: {
      high: 50,
      low: 29,
    },
    conditions: "cloudy",
    astronomy: {
      sunrise: "7:44 AM",
      sunset: "5:08 PM",
    },
  },
  {
    day: "Sunday",
    temperature: {
      high: 47,
      low: 35,
    },
    conditions: "chance of rain",
    astronomy: {
      sunrise: "7:45 AM",
      sunset: "5:07 PM",
    },
  },
];

const today = weatherForecast[0];
const Saturday = weatherForecast[1];
const Sunday = weatherForecast[2];

console.log(`1. Today's weather conditions: ${today.conditions}`);

console.log(`2. Saturday's high temperature: ${Saturday.temperature.high}`);

console.log(`3. Saturday's sunrise time: ${Saturday.astronomy.sunrise}`);

console.log(`4. Sunday's conditions: ${Sunday.conditions}`);

console.log(`5. Sunday's sunset time: ${Sunday.astronomy.sunset}`);

console.log(
  `6. The high on Sunday will be ${Sunday.temperature.high} and the low will be ${Sunday.temperature.low}. We're predicting a ${Sunday.conditions}. The sun will rise at ${Sunday.astronomy.sunrise} and set at ${Sunday.astronomy.sunset}.`,
);
