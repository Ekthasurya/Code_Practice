const fs = require("fs");
// fs.writeFileSync('./test.txt','Hello surya')
// fs.writeFile('./test.txt','Hello World Async',(err)=>{})

// const result = fs.readFileSync('./contacts.txt', 'utf-8');
// console.log(result)

// const result = fs.readFile('./contacts.txt', 'utf-8' ,(err,result)=>{
//     if(err){
//         console.log("Error",err)
//     } else{
//         console.log(result);
//     }
// } );
// console.log(result)


fs.appendFileSync("./test.txt", new Date().getDate().toLocaleString());

fs.cpSync("./test.txt","./copy.txt");