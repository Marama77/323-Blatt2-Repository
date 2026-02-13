function mul(number1, number2) {
    const result = number1 * number2;
    console.log(result);
}

mul(8, 8);
mul(11, 12);
mul(3, 7);
mul(4, 22);

function celsiusToFahrenheit(celsius) {
    const fahrenheit = celsius * 1.8 + 32;
    console.log(celsius + "°C entsprechen " + fahrenheit + "°F.");
}

celsiusToFahrenheit(0);
celsiusToFahrenheit(100);
celsiusToFahrenheit(21);
celsiusToFahrenheit(-9);

const modulo = (a, b) => a % b;

console.log(modulo(10, 3));
console.log(modulo(20, 5));
console.log(modulo(7, 4)); 