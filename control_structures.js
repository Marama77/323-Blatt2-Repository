let min = 0;
let max = 1;
let zufallsZahl = Math.random() * (max - min) + min;
let zufallsZahl1 = Math.floor(Math.random() * 6);

console.log(zufallsZahl);
console.log(zufallsZahl1);

if (zufallsZahl > 0.5) {
    console.log("Grösser als 0,5");
} else if (zufallsZahl > 0.25) {
    console.log("Grösser als 0,25");
} else {
    console.log("Grösser kleiner oder gleich 0,25");
}

if (zufallsZahl1 === 1) {
    console.log("Der Wert der Zahl ist exakt 1");
} else if (zufallsZahl1 === 3) {
    console.log("Der Wert der Zahl ist exakt 3");
} else {
    console.log("Der Wert der Zahl ist weder 1 noch 3");
}
  