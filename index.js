const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let output1El= document.querySelector("#output1-el")
let output2El= document.querySelector("#output2-el")

let resultOne=""
let resultTwo=""

function generate(){
    resultOne=""
    resultTwo=""
    for (let i=0; i<15; i++){
        let Num1=Math.floor(Math.random()*(characters.length))
        let Num2=Math.floor(Math.random()*(characters.length))
        resultOne+=characters[Num1]
        resultTwo+=characters[Num2]
    }
    output1El.textContent=resultOne
    output2El.textContent=resultTwo
}