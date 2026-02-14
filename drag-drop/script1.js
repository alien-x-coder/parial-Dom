
let todoBtn = document.querySelector("button")

let todoSection = document.querySelector("#todo")

let defaultCardValue = "New Task..."


todoBtn.addEventListener("click", ()=>{
    let card = document.createElement("div")
    card.className="card"
    card.innerText = defaultCardValue
    card.contentEditable = true
    todoSection.append(card)


    card.addEventListener("click", (e)=>{
         let currentCard = e.target 
         if(currentCard.innerText == defaultCardValue){
            currentCard.innerText = ""
         }
    })

    card.addEventListener("blur",(e)=>{
          let currentCard = e.target 
          let id

          if(currentCard.innerText == ""){
            id = setTimeout(()=>{
                currentCard.remove()
            } , 3000)
          }

          function cancelDelete(){
            clearTimeout(id)
          }

    })

    card.addEventListener("click", (e)=>{
        let currentCard = e.target 
        if(currentCard.innerText == ""){
        cancelDelete()
        }
    })
})