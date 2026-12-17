const a = ["Ram", "Shyam", "Jodu"];
const b = [30, 40, 60];
const c = [100, 100, 100];

const result = {};
a.map((value, index) => {
    result[value] = [b[index], c[index]];
});

console.log(result);