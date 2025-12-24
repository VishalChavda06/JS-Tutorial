// Data Type - Information

//  Twp type of Data Type
 
/*

  1. Primitive Data Type - 7 types :- 
     - Number {1,2,3}

     - String {"Hello" ,"Vishal"}

     - Boolean  {true , false}

     - Null {null}  {you did know what is value but you will not show any value from user side.}

     - Undefined {undefined} {you did made variable but you didn't assign any value , but we get by default value of undefined.}

     - Symbol {symbol{id}}

     - BigInt {12345432123454321} 

     MotherTongue mean is - Aisi Saari value jisko copy karana par tumhe ek real copy mil jaiyegi.


   2. Non-Primitive mean Refrence Data Type :-
     - Object {name: "Vishal", age: 20}

     - Array [1,2,3]

     - Function (function(){
        console.log("Hello");
    })

    MotherTongue mean is - Inko copy karana par real copy nahi milegi but aapko refrence milta hai parent ka.
  
*/


/* 
   
    Type of Operator - 

*/

// Example of Primitive Data Type :-
 
// String 
 let Username = "Vishal Chavda"
 console.log(Username) // Vishal Chavda

// Number
  let age = 20
  console.log(age) // 20

// Boolean 
 let isLoggin = true
 console.log(isLoggin) // true

 let isLoggout = false
 console.log(isLoggout) // false

// Null 
 let userInfo = null
 console.log(userInfo); // null

// Undefined 
 console.log(BikeName); // undefined
 let BikeName = "yamaha"

 // Symbol
 let id = Symbol("123")
 console.log(id); // Symbol(123)

 // BigInt
 let bigNumber = 123456789012345678901234567890n
 console.log(bigNumber); // 123456789012345678901234567890n


//  Example of Non-Primitive Data Type :-

// Object

let studentInfo ={
    name:"Vishal Chavda",
    age:20,
    email:"vishal@gmail.com",
    city:"surat"
}
console.log(studentInfo) // {name: "Vishal Chavda" , age:20 , email:"vishal@gmail.com", city:"surat"}

// Array 

let CarName =['Audi','BMW','Mercedes','Toyota']
console.log(CarName); // ['Audi','BMW','Mercedes','Toyota']

// Function

function sayHello(){
    console.log('Hello , welcome our Tutorial 😊')
}
sayHello(); // call the function
 
// Output is - Hello , welcome our Tutorial 😊


/*
  Dynamic typing :-
   - MotherTongue mean is - Js mein static typeing nahi hai , and yaha par hai dynamic typing. Jiska matlab hai ki aap data ko change ke skte ho kyuki yaha par dynamic typeing hai.

    Example :- 
    let a = 10
    a = "Vishal Chavda"
    a = true
    a = null
    console.log(a) //Vishal Chavda

  - Type of quirks (example :- typeof null = obeject)
    -below the example you can see the type of the data type.
*/

// Type of quirks Examples :-

let a = 12
console.log(typeof a) // Number

let b = "Vishal Chavda"
console.log(typeof b) // String

let c = true
console.log(typeof c) // Boolean

let d = null
console.log(typeof d) // Object

let e = undefined
console.log(typeof e) // undefined

let f = Symbol("123")
console.log(typeof f) // Symbol

let g = 123456789012345678901234567890n
console.log(typeof g) // BigInt

/* 
  
  Type coercion :- (== vs ===)

   MotherTonuge mean is -  conpect jsimein aapka ek data type automatically convert kar deta hai.

   example :- 
    - "5" + 1  ("5" is string and 1 is number) they can't accpet. But the answer is 51.
    
*/