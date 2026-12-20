// Functions

function sayHello(){
    console.log('hey surya')
}
sayHello()

//parameters
function add(a,b){
  console.log( a+ b)
}

add(5,6)


function multiply( c,d){
    return c*d
}
let  result = multiply(2,5)
console.log(result)

function addNumbers(){
    let ans = 0;
    for(let i =0; i< arguments.length; i++){
        ans += arguments[i]
    }
    return ans
}

let res = addNumbers(10,22,34,55)
console.log(res)

function addNumbers(...number){
    let ans = 0;
    for(let i =0; i< number.length; i++){
        ans += number[i]
    }
    return ans
}

let res2 = addNumbers(10,22,34,55)
console.log(res2)
