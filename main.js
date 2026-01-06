let player = {
    name: "Per",
    chips: 145
}

let sum = 0
let cards = []
let hasBlackJack = false
let isAlive = false
let message = ""

let messageEl = document.getElementById("message-el")
let sumEl = document.querySelector("#sum-el")
let cardEl = document.querySelector("#card-el")

let playerEl = document.getElementById("player-el")
playerEl.textContent = player.name + ": $" + player.chips

function randomNumber(){
    let ranNum = Math.floor(Math.random()*10 + 1)

    if(ranNum === 1){
        return 11
    }
    else if(ranNum > 1 || ranNum < 10){
        return ranNum
    }
    else{
        return 10
    }
}

function renderGame(){
    let firstCard = randomNumber()
    let secondCard = randomNumber()
    isAlive = true

    if(sum < 21){
        message = "Do you want to draw a new card?"
    }
    else if(sum === 21){
        message = "Wohoo! You've got Blackjack! "
        hasBlackJack = true
    }
    else{
        message = "You're out of the game!"
        isAlive = false
    }

    messageEl.textContent = message
    sumEl.textContent = "Sum: " + sum

    cardEl.textContent = "Cards: "
    for(let i=0; i<cards.length; i+=1){
        cardEl.textContent += cards[i] + " "
    }
}

function startGame(){
    renderGame()
}

function newCard(){
    if(isAlive == true && hasBlackJack == false){
        let card = randomNumber()
        sum += card
        cards.push(card)
        sumEl.textContent = "Sum: " + sum

        renderGame() 
    }   
}