const flower = {
    name: "Sunflower",
    color: "yellow",
    price: "$3.0",
};

const updatedFlowers = { ...flower, quantity: 10};
console.log(updatedFlowers);

const updatedFlowers1 = {
    ...updatedFlowers,
    quantity: updatedFlowers.quantity + 2
};

console.log(updatedFlowers1);

const { price, ...updatedFlowers2} = updatedFlowers1;

console.log(updatedFlowers2);

const animals = [
    {id: 1, name: "Nilfpferd", habitat: "Flusslandschaften"},
    {id: 2, name: "Kuckuck", habitat: "Wälder"},
    {id: 3, name: "Kamel", habitat: "Wüsten"},
];

const minId = Math.min(...animals.map(animal => animal.id));

const filteredAnimals = animals.filter(animal => animal.id !== minId);

console.log(filteredAnimals);

const reviews = [4.5, 4.0, 5.0, 2.0, 1.0, 5.0, 3.0, 4.0, 1.0, 5.0, 4.5, 3.0, 2.5, 2.0];

//Summe aller Werte berechnen
const sum = reviews.reduce((acc, value) => acc + value, 0);
//Durchschnitt berechnen
const average = sum / reviews.length;

console.log(average);

const grouped = reviews.reduce((acc, value) => {
    if(value >= 4) {
        acc.good++;
    } else if (value >= 2.5) {
        acc.ok++;
    } else {
        acc.bad++;
    }
    return acc;
}, {good: 0, ok: 0, bad: 0});

console.log(grouped);
    