
function hello(fun){ // ()=>{sum(10,20)}

    console.log(fun)
    fun() // ()=>{sum(10,20)}
  
}


// function fun(){
//   sum(10,20)
// }


let sum = (a,b)=>{
    console.log(a+b)
    // return 100
}

// function hii(){
//     sum(10,20)
// }


hello(()=>{sum(10,20)})


