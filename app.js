function myFunction(p7, p8) {
  return p7 * p8;
}

function myFunction(x, y = 50) {
  return x + y;
}
myFunction(25);


function movie(title, year){
  return title + " " + year;
}

console.log( movie("Kindergarten Cop", "1990") );

const person = {
    firstName: "Stan",
    lastName: "Lee",
    age: 17,
    height: 14,
    fullName: function(){
        return this.firstName + " " + this.lastName; 
    }
}
// We are using const - const variables cannot be reassigned or redeclared
// person is a variable identifier name
// {} is an object
console.log(person);

function throwAlert(){
    alert("Code Black");
}