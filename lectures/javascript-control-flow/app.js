console.log("Hello, world!");

let savedPassword = "password123";
let givenPassword = "passwod123";

// 1 equals an assignment operator, 2 equals signs is a comparison operator that checks for value equality, and 3 equals signs is a comparison operator that checks for both value and type equality.
console.log(savedPassword === givenPassword);

console.log(5<7 && 4>3);
console.log(5>7 || 4>3);
console.log(!true);

console.log (3>5 || !(6<4));

console.log(5!== 5);


let age = -1;
if (age >= 18){
console.log("You are can drive");
}
else if (age < 18 && age >=0){
    console.log("You are too young to drive");
}

else {
    console.log("Invalid age");
}

let color = "blue";
if (color === "red"){
    console.log("Stop");
}
else if (color === "green"){
console.log("Go");
}
else if (color === "yellow"){
    console.log("Slow");
}
else{
    console.log("ERROR");
}

console.log('-------------------------------');


// for (intialization; condition; increment/decrement){ code}

for (let j = 1; j <= 28; j++){
if (j >=15) console.log(j);
}


console.log(20% 2)

let count = 3

count +=1

console.log(count);
console.log('------------------')
for(let i =4 ; i<23; i++){
    if(i===10) continue;
    console.log(i);
}

let personAge = 1;

if (personAge >= 18){
    console.log('Adult')
}

else console.log('person is minor')
