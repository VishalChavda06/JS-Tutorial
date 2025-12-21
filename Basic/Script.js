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
/* 
        🧨 Hoisting
        - JavaScript prepares memory before running code.
        - It moves all declarations to the top — this is called hoisting.
        - But:
        - var is hoisted and set to undefined
        - let and const are hoisted but not initialized — so accessing them early gives


            console.log(a); // undefined
            - var a = 10;

          - console.log(b); // ❌ ReferenceError
          -    let b = 20;

            Common Confusions (JS Reality Checks)
        - const doesn't make things fully constant. It protects the variable, not the value.
        - var is outdated — it's better to use let and const .
        - let and const behave similarly, but const gives more safety — use it when you're not planning to reassign.

*/