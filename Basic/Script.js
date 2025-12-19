// var let const -Information 

// var is global scope they not repect any block scope
console.log(a)
var a = 10;
//  answer is undefind

// let block level scope they are not allowed to redeclare the variable and they are not allowed to access the variable before the declaration

let UserName = "Vishal Chavda"
console.log(UserName)

//   answer is Error : UserName is not defined

//   but let us block scopt use it you can't use outside the block scope
{
    let StudentName = "Nil"
}
console.log(StudentName)
//   answer is Error: StudentName is not defined 
//   but you can use it inside the block scope
{
    let StudentName = "Nil"
    console.log(StudentName)
}
//   answer is Nil

//   const is block level scope they are not allowed to redeclare the variable and they are not allowed to access the variable before the declaration

const UserId = 1234567890
console.log(UserId)


//   TDZ -Temporal Dead Zone - is the time between the declaration and the initialization of the variable.
//  Hoisting is the process of moving the declaration to the top of the scope.