(function add(a,b){
    console.log(a + b);
})(2,3);

(function say(){
    console.log("Hey");
})();


(()=> console.log("i am es6"))();


// const data = (async () => await fetch())()

const atm =function(initialBalance){
    let balance = initialBalance;
    function withdraw(amt){
        if(amt > balance){
            return "Are you kidding !"
        }else{
            balance -= amt;
            return balance;
        }
    }
    return {withdraw};
}

const surya = atm(1000);
console.log(surya.withdraw(100));