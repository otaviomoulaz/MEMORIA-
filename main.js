var activeCards = []
 var allImages
 function starGame(selectedTheme)
 { var imageExtension = ".PNG"
 if(selectedTheme==="copa2022") {
  var imagesFolder ="image/copa2022"
  var images = [
    "neymar",
    "messi",
    "alba",
    "arrascaeta",
    "cristiano",
    "debruyne",
    "kane",
    "lewandowski",
    "mbappe",
    "vandijk",
  ]
 }else if (selectedTheme==="FERRARI"){
  var imagesFolder ="image/ferrari"
  var images = [
    "ferrari",
    "ferrari2",
    "ferrari3",
    "ferrari4",
    "ferrari5",
    "ferrari6",
    "ferrari7",
    "ferrari8",
    "ferrari9",
    "ferrari10",
  ]
  }else if (selectedTheme==="lamborghini"){
    var imagesFolder ="image/lamborghini"
    var images = [
      "lamborghini",
      "lamborghini1",
      "lamborghini2",
      "lamborghini3",
      "lamborghini4",
      "lamborghini5",
      "lamborghini6",
      "lamborghini7",
      "lamborghini8",
      "lamborghini9",
      "lamborghini10",
    ]
    }
 var numberOfCards = 10
if (numberOfCards > images.length) {
  alert("os number cartoes selecionado maior que o numero de imagens ")
} else {
  images = images.slice(0, numberOfCards)
}
var imagesCopy = images.slice(0)
 allImages = images.concat(imagesCopy)
allImages = shuffle(allImages)
function shuffle(array) {
  return array.sort(function (a, b) {
    return (Math.random() * 2 - 1);
  });
}
var startTime
var cardsBox = document.getElementById("cardsBox")
for (let i = 0; i < allImages.length; i++) {
  let card = document.createElement("div")
  card.className = "card"
  let cardBack = document.createElement("div")
  cardBack.className = "cardBack show";
  cardBack.id = "cardBack-" + i;
  let cardFront = document.createElement("img")
  cardFront.className = "cardFront hidden";
  cardFront.id = "cardFront-" + i + "-" + allImages[i];
  cardFront.src = imagesFolder + "/" + allImages[i] + imageExtension;
  cardBack.onclick = function () {
    if (startTime === undefined) {
      startTime = new Date()
    }
    activeCards.push(cardFront)
    if (activeCards.length <= 2) {
      flipCard(cardBack, cardFront);
    }
    if (activeCards.length === 2) {
      if (isMatch(activeCards[0], activeCards[1])) {
       activeCards[0].classList.add("match")
        activeCards[1].classList.add("match")
        activeCards = []
        if (isEndOfGame()) {
          setTimeout(function () {
            let totalTime = Math.round((new Date() - startTime) / 1000)
            alert("fim de jogo! seu tempo foi de  " + totalTime + "segundos.\nPressione F5 para jogar novamente.")
          }, 500)
        }
      } else {
        hideCardsAfterDelay();
      }
    }
  }
  card.appendChild(cardBack);
  card.appendChild(cardFront);
  cardsBox.appendChild(card);
}
function flipCard(card1, card2) {
  card1.classList.remove("show");
  card1.classList.add("hidden");
  card2.classList.remove("hidden");
  card2.classList.add("show");
}
function hideCardsAfterDelay() {
  setTimeout(function () {
    let idCard0 = activeCards[0].id.split("-")[1]
    let idCard1 = activeCards[1].id.split("-")[1]
    let cardBack0=document.getElementById("cardBack-"+idCard0) 
    let cardBack1=document.getElementById("cardBack-"+idCard1) 
  flipCard(activeCards[0],cardBack0)
  flipCard(activeCards[1],cardBack1)
activeCards=[]
    },2000)
  }
function isMatch(card1,card2){
if(card1.id.split("-")[2]===card2.id.split("-")[2]){
 return true 
} else{
  return false
}
}
function isEndOfGame(){
let matchedCards=document.getElementsByClassName("match")
if(matchedCards.length===allImages.length){
return true 
}else{
return false
}
}
}




