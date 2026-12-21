function add(a,b,cb){ // High order function
    let result = a + b;
    cb(result)

    return () => console.log(result)
}

let resultFunction = add(4,5, () => {}) // callback function
resultFunction()


