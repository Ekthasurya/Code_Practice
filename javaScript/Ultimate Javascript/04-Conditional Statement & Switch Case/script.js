const age =87;

if(age >=18){
    console.log("Yes! You can vote")
}else if(age>=80){
    console.log("Yes! You are adult")
}else{
    console.log("No! You can not vote")
}

age >= 18 ? console.log('yes') : console.log('no')

const option = 4;

switch(option){
    case 1 :{
        console.log('Namaste')
        break
    }
    case 2 :{
        console.log('Hello')
        break
    }
    case 3:{
        console.log('Bonjor')
        break
    } 
    default: console.log('Invaild Option')
}

let a = 30;
let b = 40;
let opt = '+';

switch(opt){
    case '+' : {
        console.log(a + b);
        break
    }
    case '-' : {
        console.log(a + b);
        break
    }
    case '*' : {
        console.log(a + b);
        break
    }

    default: console.log('Invaild Option')
}
