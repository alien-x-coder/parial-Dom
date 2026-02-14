

let obj = {
    a: 10 , 
    b: ['apple', "mango"],
    c: true ,
    // d: ()=>{console.log("Helllooo")}
}

// convert to JSON: 

console.log(obj, typeof obj)
let jsonAns = JSON.stringify(obj) //string

console.log(jsonAns, typeof jsonAns)

// console.log(jsonAns[0])


let obj2 = JSON.parse(jsonAns) 
console.log(obj2)





// number 

// obj = {
//  a: 10 ,
//  b: "ramesh",
//  c: [10,'pankaj']
// }