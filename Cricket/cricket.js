let localStr = localStorage.getItem("score");

let scoreBoard;

updatescoreBoard(localStr);

function updatescoreBoard(str) {
  scoreBoard = str
    ? JSON.parse(str)
    : {
        noOfAttempts: 0,
        userScore: 0,
        computerScore: 0,
        noOfTie: 0,
      };

  scoreBoard.displayScore = function () {
    document.querySelector("#final-score").innerHTML =
      `Attempt : ${this.noOfAttempts} &nbsp Won : ${this.userScore} &nbsp lost : ${this.computerScore} &nbsp Tie : ${this.noOfTie}`;
  };
}

scoreBoard.displayScore();

function computerChoiceGenerator() {
  let randomNumber = Math.ceil(Math.random() * 3);

  if (randomNumber === 1) {
    return "Bat";
  } else if (randomNumber === 2) {
    return "Ball";
  } else {
    return "Stump";
  }
}

function getResult(userMove, computerMove) {
  scoreBoard.noOfAttempts++;

  if (userMove === "Bat") {
    if (computerMove === "Bat") {
      scoreBoard.noOfTie++;

      return `It's a tie.`;
    } else if (computerMove === "Ball") {
      scoreBoard.userScore++;

      return "User won.";
    } else {
      scoreBoard.computerScore++;

      return "Computer has been won.";
    }
  } else if (userMove === "Ball") {
    if (computerMove === "Bat") {
      scoreBoard.computerScore++;

      return "Computer has been won.";
    } else if (computerMove === "Ball") {
      scoreBoard.noOfTie++;

      return `It's a tie`;
    } else {
      scoreBoard.userScore++;

      return "User won";
    }
  } else {
    if (computerMove === "Bat") {
      scoreBoard.userScore++;

      return "User won";
    } else if (computerMove === "Ball") {
      scoreBoard.computerScore++;

      return "Computer has been won";
    } else {
      scoreBoard.noOfTie++;

      return `It's a tie`;
    }
  }
}

function displayResult(userMove, computerMove, resultMsg) {
  if (userMove) {
    localStorage.setItem("score", JSON.stringify(scoreBoard));
  }

  document.querySelector("#user-move").innerText = userMove
    ? `You have choosen ${userMove}.`
    : "";

  document.querySelector("#computer-move").innerText = computerMove
    ? `Computer's choice is ${computerMove}.`
    : "";

  document.querySelector("#final-result").innerText = resultMsg || "";

  scoreBoard.displayScore();
}
