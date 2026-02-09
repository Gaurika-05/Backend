const fs = require("fs");
// console.log(fs);

// function read() {
//   const data = fs.readFileSync("./to-do.json", "utf-8");
//   return data;
// }
// console.log(read());
const path=require("path");
const todoPath =  path.join(__dirname,"to-do.json");
console.log(todoPath);

function read() {
const data = fs.readFileSync("./to-do.json","utf-8");
return JSON.parse(data);
}

function write(todo) {
  fs.writeFileSync(todoPath,JSON.stringify(todo,null,2));
}

let todo=[
    {"name":"gaurika"},
    {"age":"19"}

];

write(todo);
