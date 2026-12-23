let userScore = 0;
let compScore = 0;

let choices = document.querySelectorAll('.choice');
choices.forEach((choice) => {
  choice.addEventListener('click', (evt) =>{
    let userChoice = choice.getAttribute('id');
    let compChoice = compChoiceGenerator();
    let result = resultGenerator(userChoice, compChoice);
    updateScore();
    displayResult(result, userChoice, compChoice);
  });
});
function compChoiceGenerator(){
  let options = ['rock', 'paper', 'scissors'];
  let randomIdx = Math.floor(Math.random()*3);
  return options[randomIdx];
}
function updateScore(){
  document.querySelector('#user-score').innerText = userScore;
  document.querySelector('#comp-score').innerText = compScore;
}
function displayResult(result, userChoice, compChoice){
  let message = document.querySelector('#msg');
  if(result === 'won'){
    message.style.backgroundColor = 'green';
    message.innerText = `Congratulations, You won the game. Your ${userChoice} beats ${compChoice}`;
  }else if(result === 'lost'){
    message.style.backgroundColor = 'red';
    message.innerText = `Sorry, You lost the game. ${compChoice} beats your ${userChoice}`;
  } else{
    message.style.backgroundColor = '#081b31';
    message.innerText = "It's a draw, try again";
  }
}

function resultGenerator(userChoice , compChoice){
  if(userChoice === 'rock'){
    if(compChoice === 'rock'){
      return 'draw';
    }
    if(compChoice === 'paper'){
      compScore++;
      return 'lost';
    }
    if(compChoice === 'scissors'){
      userScore++;
      return 'won';
    }
  }
  if(userChoice === 'paper'){
    if(compChoice === 'rock'){
      userScore++;
      return 'won';
    }
    if(compChoice === 'paper'){
      return 'draw';
    }
    if(compChoice === 'scissors'){
      compScore++;
      return 'lost';
    }
  }
  if(userChoice === 'scissors'){
    if(compChoice === 'rock'){
      compScore++;
      return 'lost';
    }
    if(compChoice === 'paper'){
      userScore++;
      return 'won';
    }
    if(compChoice === 'scissors'){
      return 'draw';
    }
  }
}