let userScore = 0;
let compScore = 0;
let isGameStart = false;

const choices = ["rock", "paper", "scissor"];




const rockBtn = document.getElementById("rock");
const paperBtn = document.getElementById("paper");
const scissorBtn = document.getElementById("scissor");
const playBtn = document.querySelector(".play");

const userScoreText = document.querySelector(".you p");
const compScoreText = document.querySelector(".comp p");

playBtn.addEventListener("click", function(){
    isGameStart = true;
    playBtn.innerText = "Choose one";
})

function getCompChoice() {
    let randomIndex = Math.floor(Math.random()*3);
    return choices[randomIndex];
}

function resetPlay () {
    setTimeout(function () {
        playBtn.innerText = "Play";
    }, 2500);
}

function playGame(userChoice) {
    if(isGameStart === false) {
        playBtn.innerText = "Play";
        return;
    }
    let compChoice = getCompChoice();

    if(userChoice === compChoice) {
        playBtn.innerText = "Draw! both chooses ", + compChoice;
        resetPlay();
        return;
    } else if (
        (userChoice === "rock" && compChoice === "scissor") ||
        (userChoice === "paper" && compChoice === "rock") ||
        (userChoice === "scissor" && compChoice === "paper")
    ) {
        userScore = userScore + 1;
        userScoreText.innerText = userScore;
        playBtn.innerText = "You Win!! Computer choose " + compChoice;
        resetPlay();
        return;
    } else {
        compScore = compScore + 1;
        compScoreText.innerText = compScore;
        playBtn.innerText = "You Lose, computer chooses " + compChoice;
        resetPlay();
        return;
    }
}

rockBtn.addEventListener("click", function() {
    playGame("rock");
});
paperBtn.addEventListener("click", function() {
    playGame("paper");
});
scissorBtn.addEventListener("click", function() {
    playGame("scissor");
});