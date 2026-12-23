function add(a,b){
    return a + b;
}

function squre(value){
    return value * value;
}

function multiply(args){
    return args[0] * args[1]
}

function addTwoandSqure(a,b){
    return squre(add(a,b))
}

const addResult = add(2,3)
console.log(squre(addResult))

function composeTwoFunction(fn1,fn2){
    return function(a, b){
        return fn2(fn1(a,b))
    }
}

function compose(...fns){
     return function(...values){
      return  fns.reduceRight((a,b) =>b(a),values)
     }
}

const composeAll = (...fns) => (...val) => fns.reduce((a,b) => b(a),val);


const c2f = (fn1,fn2) => (a,b) =>fn2(fn1(a,b));

const task = composeAll(multiply,squre, function(val){
    return val +1;
});
console.log(task(2,3))