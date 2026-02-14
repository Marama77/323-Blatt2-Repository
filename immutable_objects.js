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