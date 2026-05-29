let randNumber = parseInt(Math.random()*10+1);
console.log(randNumber);

const submit = document.querySelector('#subt');
const userInput = document.querySelector('#guessField');
const guessSlot = document.querySelector('.guesses');
const remaining = document.querySelector('.LastResult');
const LowOrHi = document.querySelector('.lowOrHi');
const startOver = document.querySelector('.resultParas');

const p = document.createElement('p');

let prevGuess = [];
let numGuess = 0;

let playGame = true;

if (playGame) {
    submit.addEventListener('click', function (e){
        e.preventDefault();
        const guess = parseInt(userInput.value);

        validateGuess(guess);
    });
}

function validateGuess(guess){
    if (isNaN(guess)) {
        alert("Please enter a Valid Number");
    }else if(guess<1){
        alert("Please enter number greater than 1")
    }else if(guess>10){
        alert("Please enter number less than 10")
    }else{
        prevGuess.push(guess);
        displayGuess(guess)
        checkGuess(guess)
        if(numGuess === 3 && guess!= randNumber){
            displayGuess(guess);
            displayMessage(`Game Over ! Random number was ${randNumber}`)
            endGame();
        }
        // else{
        //     displayGuess(guess)
        //     checkGuess(guess)
        // }
    }
}

function checkGuess(guess) {
    if(guess === randNumber){
        displayMessage(`Correct Guess! Hacker Detected 😎`)
        LowOrHi.style.color="green";
        endGame();
    }
    else if(guess<randNumber){
        displayMessage("Number is low")
        LowOrHi.style.color="red"
    }
    else if(guess>randNumber){
        displayMessage("Number is high")
        LowOrHi.style.color="red"
    }
}

function displayGuess(guess) {
    userInput.value=''
    userInput.placeholder="enter next guess"
    guessSlot.innerHTML+=`${guess} `
    numGuess++;
    remaining.innerHTML=`${3-numGuess}`;
    
}

function displayMessage(message){
    LowOrHi.innerHTML=`<h3>${message}</h2>`;
}

function endGame() {
    userInput.value='';
    userInput.setAttribute('disabled','');
    submit.setAttribute('disabled','');
    p.classList.add('button');
    p.innerHTML=`<h2 id="newGame">play Again 😎</h2> `;
    startOver.appendChild(p);
    playGame=false;
    newGame()
    
}

function newGame() {
    const newGameButton = document.querySelector('#newGame');
    newGameButton.addEventListener('click' , function(e){
        randNumber=parseInt(Math.random()*10+1);
        prevGuess=[]
        numGuess=1
        guessSlot.innerHTML=''
        remaining.innerHTML=`${3-numGuess}`;
        userInput.removeAttribute('disabled')
        submit.removeAttribute('disabled')
        startOver.removeChild(p)
        playGame=true;
    })
}