console.log('Array lesson')

/*
1.string
2.number
3.boolean
4.null
5.undefined
6.arrays
7.objects
*/ 

const myName = 'Bushra';

console.log(myName.toLocaleUpperCase())

function sayHello(name){
    console.log('hello ' +name)
}

sayHello('noor')


//Start actual array lesson
// it can have multi datatype
const myStudents = ['bushra','fatima','kawther']
console.log(myStudents)

//accessing value in the arrays start from 0
console.log(myStudents[1])

//start from 1
console.log(myStudents.length)

//pop() removes last elem on the array

console.log(myStudents.pop())
console.log(myStudents)

//push() adding to the end of array

myStudents.push('Lara')
console.log(myStudents)


//shift() remove first elem in array
myStudents.shift()
console.log(myStudents)

//unshift() add elem to the begining of the array
myStudents.unshift('Bushra')
console.log(myStudents)

//ex1: 
console.log('-------------------------------------')
const technolgies = ['HTML','CSS','JavaScript']
technolgies.push('Python')
console.log(technolgies)
technolgies.unshift('Node')
console.log(technolgies)
console.log('**************************')

//ex2
technolgies.forEach(function(tech){console.log(tech)})
console.log('**************************')
for(let i=0;i<technolgies.length;i++){
    console.log(technolgies[i])
}
console.log('**************************')
for(let oneTech of technolgies){
    console.log(oneTech)
}

//splice(startPoint,deleteCount,whatToAdd) add or remove of the middel of the array
myStudents.splice(1,2,'Noor','Mona')
console.log(myStudents)

// this wont delete anyone
myStudents.splice(1,0,'Maram','Mona')
console.log(myStudents)

// to get last value
console.log(myStudents.at(-1))
//or
console.log(myStudents.length-1)


//loops - you can pick start and finish
for(let i=0;i<myStudents.length;i++){
    console.log(myStudents[i])
}

//for of loop
console.log('------------------------------')
for(let oneStudent of myStudents){
    console.log(oneStudent)
}

//includes check of the val exsists on the array

console.log(myStudents.includes('Zaid'))

//indexOf() if its on arr it return its index else return false
console.log(myStudents.indexOf('Mona'))

//forEach it has to be a function, its same as the for of

myStudents.forEach(function(anyVarName){console.log('loop is done')})

//slice() it can take slice of the array and makes a copy of it
//there are methods that change the og array--> push/pop/shift/unshift/splice and some not--> includes/indexOf/slice

const copyOfArr = myStudents.slice(0,4)
console.log(copyOfArr)

//join() and split()

const smth = 'Welcome to SEB everyone'
const converteToArr = smth.split(' ')
console.log(converteToArr)

//to make it again as array
console.log(converteToArr.join('-'))

//you can onvere any datatype to any datatype "casting ?"
console.log(Number('8'))

console.log(String(4))

console.log(Boolean('false'))

