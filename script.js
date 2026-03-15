let step = 0

function nextStep(){

step++

let envelope = document.getElementById("envelope")
let text = document.getElementById("instruction")

if(step === 1){
    envelope.classList.add("open")
    text.innerText = "One last tap"
}

if(step === 2){
    text.innerText = "❤️"
}

}
