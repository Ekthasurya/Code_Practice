// function add(a,b,c){
//     return a+ b+ c;
// }
// let a;
// let b;
// let c;

// console.log(add(2,5,10))

function add(a){
    return function(b){
        return function(c){
            return a + b + c;
        }
    }
}

console.log(add(2)(3)(5));

// function sendAutoEmail(to){
//          return function(subject){
//             return function(body){
//                 console.log(`Sending Email to ${to} with subject ${subject}: ${body}`)
//             }
//          }
// }

const sendAutoEmail = (to) => (subject) =>(body) =>
    `Sending Email to ${to} with subject ${subject}: ${body}`

let step1 = sendAutoEmail('suryakiranmajhi1999@gmail.com')
let step2 = step1("New order Confirmation")

step2("hey Surya, here is something for you")
