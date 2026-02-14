

function hello(fun){
   // fun  = (a,b)=>{console.log(a+b)}
   console.log(fun)
    fun()
}


let sum = (a,b)=>{console.log(a+b)}

function hii(){
    sum(10,20)
}

hello(hii)