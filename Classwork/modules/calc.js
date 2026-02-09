// const sum=(a,b)=>{
//     return a+b;
// }
// const sub=(a,b)=>{
//     return a-b;
// }
// module.exports={sum,sub};


// let count=0;
// count++;
// module.exports=count;


const fs=require("fs");

fs.writeFile("./data.txt","hi" ,{flag:"r+" }, (err)=>{
    if(err){
        console.log("Error", err);
    } else {
        console.log("File written successfully");
    }  
    });
        

