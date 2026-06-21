console.log('')

//declear an object

const myStudent = {
    name: 'Bushra',
    phone: 12345678,
    city: 'Manama',
    languages: ['English','Arabic','Chinese']
}


console.log(myStudent.languages[0])


// add new proberty to my objects
myStudent.homeAddress = '123 main' 
console.log(myStudent.homeAddress)

//change a key value pair
myStudent.city = 'tubli'
console.log(myStudent.city)

//delete a key value
delete myStudent.city
console.log(myStudent)

myStudent.homeAddress= {
    street: 123,
    streetNum: 456,
    blockNum: 789
}

console.log(myStudent.homeAddress.street)

const allStudents = [
    {
        studentName: 'ali'
    },
    {
        studentName: 'noor'
    },
    {
        studentName: 'nuha'
    }
]

console.log(allStudents[1])
console.log('------------------')
for(let oneStudent of allStudents){
    console.log(oneStudent)
}

allStudents.push({studentName:'Ahmed'})
console.log(allStudents)


/*
Exercise 1:
Loop through this array of objects
console.log the following string:
"I am [teacherName] and I am from [country]"
*/
const allTeachers =
[
{teacherName: "Omar", country: 'Saudi Arabia', languages: ['English',' Half Arabic']},
{teacherName: "Zaid", country: 'Bahrain', languages: ['English','Arabic']},
{teacherName: "Israa", country: 'Bahrain', languages: ['English','Arabic']}
]
// BONUS: print all the languages the teachers speak like follows (Hint: Nested loops):
// "I am [teacherName] and I am from [country] and I speak these languages:"

for(let teacher of allTeachers){
   console.log("I am "+teacher.teacherName+" and Im from "+teacher.country)
}
console.log('---------------------')
for(let tech of allTeachers){
     console.log('I am '+tech.teacherName+' and I am from '+tech.country)
    for(let lang of tech.languages){
        console.log(' and I speak these languages:'+lang)
    }
}


const newStudents = {
    studentName: 'Fasil',
    sayHi: function(){
        console.log('Hi '+ this.studentName)
    }
}

newStudents.sayHi()


const omerAccount = {
    owner: 'omer',
    balance: 700,
    withdraw:function(amount){
        omerAccount.balance-= amount
    }
}

omerAccount.withdraw(400)
console.log(omerAccount)

