const studentGrades = [ 
    {name: 'Joe', grade: 88},
    {name: 'Jen', grade: 94},
    {name: 'Steph', grade: 77},
    {name: 'Allen', grade: 60},
    {name: 'Gina', grade: 54},
];
//Note --> Buchstabe
const gradeToLetter = grade => {
    if (grade >= 90) return "a";
    if (grade >= 80) return "b";
    if (grade >= 70) return "c";
    if (grade >= 60) return "d";
    return "f";
};
//Gecurryte Funktion für Feedback
const feedbackText = letter => name => {
    const messages = {
        a: "Excellent job",
        b: "Nice job",
        c: "Well done",
        d: "What happened",
        f: "Not good",
    };
    return `${messages[letter]} ${name}, you got an ${letter}`;
};
//Transformation mit map
const studentFeedback = studentGrades.map(student =>
    feedbackText(gradeToLetter(student.grade))(student.name)
);
console.log(studentFeedback);

const R = require("./rambda.min.js");
const names = ["Marianne", "Karl", "Alfred"];
const greet = R.curry((greeting, name) => {
    return `${greeting} ${name}!`;
});
const goodMorning = greet("Good Morning");
console.log(names.map(goodMorning));

const zooAnimals = [{name: "Tiger"}];
//Impure-Funktion
let arrayLengthCounter = 0;
function getArrayLenght(zooAnimals) {
    zooAnimals.forEach(() => {
        arrayLengthCounter++;
    });
    return arrayLengthCounter;
}
//Pure-Funktion
function getArrayLenghtPure(zooAnimals) {
    return zooAnimals.length;
}

console.log(zooAnimals);
console.log(getArrayLenghtPure(zooAnimals));
console.log(zooAnimals);
console.log(getArrayLenght(zooAnimals));
console.log(getArrayLenght(zooAnimals));
console.log(getArrayLenght(zooAnimals));