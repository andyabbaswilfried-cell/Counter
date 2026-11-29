const plusButton = document.querySelector("#plus")
const minusButton = document.querySelector("#minus")
const resetButton = document.querySelector("#reset")
const counterDisplay = document.querySelector("span")
let counter= 0
console.log(plusButton)
function  updateDisplay(){
    counterDisplay.textContent= counter
}
plusButton.addEventListener("click",()=>{
    counter+=1
    updateDisplay()
})
minusButton.addEventListener("click",()=>{
    counter-=1
   updateDisplay()
})
resetButton.addEventListener("click",()=>{
    counter=0
    updateDisplay()
})