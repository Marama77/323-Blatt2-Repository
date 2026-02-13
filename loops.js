for (let i = 0; i < 11; i++) {
    console.log(i);
}

while (true) {
    const zufallsZahl = Math.floor(Math.random() * 10) + 1;
    console.log(zufallsZahl);

    if (zufallsZahl > 8) {
        break;
    }
}

const flowers = [
    {Art: "Rose"},
    {Art: "Krokus"},
    {Art: "Tulpe"},
    {Art: "Vergissmeinnicht"},
    {Art: "Sunflower"},
];

for (const blume of flowers) {
    console.log(blume.Art);
  }