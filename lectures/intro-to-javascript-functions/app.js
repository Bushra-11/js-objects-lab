// 2 part of writing functions 
// 1 declear function
// 2 call the function 

console.log()

function greetAli(){
    console.log('=============')
    console.log('Hello Ali')
    console.log('=============')

}

function greetStudents(name , course){
    console.log('=============')
    console.log('Hello '+ name + ' in ' + course)
    console.log('=============')
}

greetStudents('Bushra', 'SEB');

function addTwoNumbers(num1, num2){
    let add = num1 + num2;
    console.log(add)
}

addTwoNumbers(4,6)

let phoneNumber = 12345678
function generateEmail(firstName, lastName){
    return `${firstName}.${lastName}@generalassemply.com`
}

let firstName = 'tara'
let lastName = 'Ali'
const email = generateEmail('Bushra','Husain')

console.log(`Welcome ${firstName} your phone number is ${phoneNumber} and your email ${email}`)

function greetUser(name,time){
console.log('Good '+time+ ', ' + name)
}

greetUser('sam', 'morning')

// 2 ways to define function 
// function expration
function multiNum(n1,n2){
    return n1*n2;
}

// function declearation
const multiTwo = function(n1,n2){
    return n1*n2
}

// arrow function
// adv : if we are returning one line of code we can return and the {} 
// if we have 1 pramter we dont need ()
const multiTwoNums = num => n1 * n2