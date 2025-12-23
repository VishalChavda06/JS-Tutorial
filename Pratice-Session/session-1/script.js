// 1. What will be the output? Explain why

console.log(typeof null)
// Object

// 2. Explain Hoisting with example

console.log(a)
var a = 10
// undefined

//  but compare in let 
// console.log(b)
let b = 23
// ReferenceError: b is not defined


// 3. What is Closure? Explain with output
let ouuter = () => {
    let count = 0
    return function inner() {
        count++
        console.log(count);
    }
}

let result = ouuter()
result()
result()

// 1 2 ...


// 4. What will be the output? Explain == vs ===

console.log(5 == "5")   // true  (only value is compared, type is coerced)
console.log(5 === "5")  // false (value AND type must be same)


// 5. What will be the output of truthy / falsy values?

console.log(Boolean(0))        // false
console.log(Boolean(""))       // false
console.log(Boolean("hello"))  // true
console.log(Boolean([]))       // true (empty array is truthy)
console.log(Boolean(null))     // false


// 6. Practice with array methods: push, pop, length

let numbers = [1, 2, 3]
numbers.push(4)
console.log(numbers)       // [1, 2, 3, 4]

let last = numbers.pop()
console.log(last)          // 4
console.log(numbers.length) // 3


// 7. Function practice: parameters and return value

function add(a, b) {
    return a + b
}

let sum = add(10, 15)
console.log(sum) // 25


// 8. Scope practice: var vs let

if (true) {
    var x = 100   // function-scoped
    let y = 200   // block-scoped
}

console.log(x) // 100 (accessible outside the if block)
// console.log(y) // ReferenceError: y is not defined


// 9. Practice with objects: dot vs bracket notation

let person = {
    name: "Vishal",
    age: 25,
    "home-city": "Ahmedabad"
}

console.log(person.name)          // Vishal
console.log(person["home-city"])  // Ahmedabad


// 10. Practice with for loop

for (let i = 1; i <= 5; i++) {
    console.log("Count:", i)
}
// Output:
// Count: 1
// Count: 2
// Count: 3
// Count: 4
// Count: 5

