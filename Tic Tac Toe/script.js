let boxes = document.querySelectorAll(".box");
let turnX = true;
let winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
let i = 0; //number of clicks

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnX) {
      box.style.color = "#C33149";
      box.innerText = "X";
      turnX = false;
    } else {
      box.style.color = "#A42CD6";
      box.innerText = "0";
      turnX = true;
    }
    box.disabled = true;
    i++; //Checks for draw
    let gotWinner = checkWinner();
    if ((i === 9) && (!gotWinner)) {
      displayResult("Draw");
    }
  });
});

function checkWinner() {
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;
    if (pos1Val && pos2Val && pos3Val) {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        disableAllBtn();
        displayResult(pos1Val);
        return true;
      }
    }
  }
}

function displayResult(winner) {
  let msgContainer = document.createElement("div");
  let message;
  if(winner == "X"){
    msgContainer.style.color = "#C33149";
    message = "Congratulations, the winner is Player 'X'";
  }else if(winner == "0"){
    msgContainer.style.color = "#A42CD6";
    message = "Congratulations, the winner is Player '0'"; 
  }else {
    msgContainer.style.color = "#FDE74C";
    message = "The game is a draw";
  }
  msgContainer.innerHTML = `
    <p class="msg">${message}</p>
    <button id="new-game-btn" onclick="window.location.reload();">New Game</button>
  `;
  //Here the page is reloaded on the button click. we can also initialize all the values.
  document.querySelector(".container").after(msgContainer);
}
function disableAllBtn() {
  boxes.forEach((box) => {
    if (!box.disabled) {
      box.disabled = true;
    }
  });
}
