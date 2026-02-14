const persons = [
    {id: 1, firstName: "Marianne", lastName: "Stieber", age: 49},
    {id: 2, firstName: "Paulette", lastName: "Kyburz", age: 92},
];

const updatedPersons = [
    ...persons,
    {id: 3, firstName: "Notburga", lastName: "Gunderich", age: 93}
];
console.log(updatedPersons);

const updatedPersons1 = updatedPersons.map(changeAge);
function changeAge(person) {
    if(person.id === 2) {
        return {...person, age: 82};
    }
    return person;
}

console.log(updatedPersons1);