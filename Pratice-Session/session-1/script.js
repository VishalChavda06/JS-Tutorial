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


// 3 What is Closure? Explain with output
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

// 1 2 3...

