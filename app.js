const startGame = document.querySelector('.begin button');
const helpBtn = document.querySelector('.help button');
const playerName = document.querySelector('.player');
const dealer = document.querySelector('.dealer');
const stake = document.querySelector('.stake');
const newCardBtn = document.querySelector('.new-card button');
const hitBtn = document.querySelector('.hit button');
const dealersTurnBtn = document.querySelector('.dealers-turn button');
const num1 = document.querySelector('.num1');
const num2 = document.querySelector('.num2');
const cardsAddedDiv = document.querySelector('.cards-added');
const addedCard = document.querySelector('.added-num');
const sum = document.querySelector('.sum');
const space = document.querySelector('.space');
const stakeDialog = document.querySelector('#stake-amount');
const dialogStake = document.querySelector('#stake-amount');
let userName = prompt("Please enter your name: ");

if (userName == "" || userName == " ") {
    userName = "Player"
}

playerName.textContent = `${userName}: €0`;
let playerMoneyStored = 0;
let stakeAmtStored = 0;
let dealerMoneyStored = 0;
let isInitialGame = true;

function startGameFunction() {
    startGame.style.display = 'block';
    newCardBtn.style.display = 'none';
    hitBtn.style.display = 'none';
    dealersTurnBtn.style.display = 'none';

    let playerMoney;
    while (true) {
        const input = prompt("How much money do you want to start with?");
        if (input === null) {
            return;
        }

        playerMoney = Number(input);
        if (isNaN(playerMoney) || playerMoney <= 0) {
            alert("Please enter a valid amount of money greater than 0.");
            continue;
        }

        playerName.textContent = `${userName}: €${playerMoney}`;
        break;
    }

    playerMoneyStored = playerMoney;
    let stakeAmount = Number(prompt("How much do you want to stake?"));
    if (isNaN(stakeAmount) || stakeAmount <= 0 || stakeAmount > playerMoney) {
        dialogStake.showModal();
    }
    else {
        playerName.textContent = `${userName}: €${playerMoney - stakeAmount}`;
        stake.textContent = `Stake: €${stakeAmount}`;
        startGame.style.display = 'none';
        newCardBtn.style.display = 'block';
    }
    stakeAmtStored = stakeAmount;
}

function staking() {
    startGame.style.display = 'block';
    newCardBtn.style.display = 'none';
    hitBtn.style.display = 'none';
    dealersTurnBtn.style.display = 'none';

    let stakeAmount = Number(prompt("How much do you want to stake?"));
    let currentBalance = parseInt(playerName.textContent.split(': €')[1]);
    
    if (isNaN(stakeAmount) || stakeAmount <= 0 || stakeAmount > currentBalance) {
        dialogStake.showModal();
    }
    else {
        playerName.textContent = `${userName}: €${currentBalance - stakeAmount}`;
        stake.textContent = `Stake: €${stakeAmount}`;
        startGame.style.display = 'none';
        newCardBtn.style.display = 'block';
    }
    stakeAmtStored = stakeAmount;
}

startGame.addEventListener('click', () => {
    if (isInitialGame) {
        startGameFunction();
        isInitialGame = false;
    } else {
        staking();
    }
});

newCardBtn.addEventListener('click', () =>{
    num1.textContent = `${Math.floor(Math.random() * 11) + 1}`;
    num2.textContent = `${Math.floor(Math.random() * 11) + 1}`;
    sum.textContent = `Sum: ${parseInt(num1.textContent) + parseInt(num2.textContent)}`;
    newCardBtn.style.display = 'none';
    hitBtn.style.display = 'block';
    dealersTurnBtn.style.display = 'block';
    space.style.gap = '10rem'
});


function winOrLose() {
    let dealerAmount = Math.floor(Math.random() * 11) + 1;
    if (sum.textContent === `Sum: ${dealerAmount}`) {
        alert("It's a tie!");
        playerName.textContent = `${userName}: €${stakeAmtStored + playerMoneyStored}`
        resetGame();
    }
    else if (sum.textContent > `Sum: ${dealerAmount}`) {
        alert("You win!");
        playerName.textContent = `${userName}: €${stakeAmtStored + playerMoneyStored}`
        resetGame();
    }
    else if (sum.textContent < `Sum: ${dealerAmount}`){
        alert("You lose! dealer win");
        dealerMoneyStored += stakeAmtStored;
        dealer.textContent = `Dealer: €${dealerMoneyStored}`;
        resetGame();
    }
}
function hit(){
    let addedNum = Math.floor(Math.random() * 11) + 1;
    cardsAddedDiv.innerHTML += `<span class="added-num">${addedNum}</span>`;

    let TotalAddNum = 0;
    Array.from(cardsAddedDiv.querySelectorAll('.added-num')).forEach(addedNum => {
        TotalAddNum += parseInt(addedNum.textContent);
    });

    let currentSum = parseInt(num1.textContent) + parseInt(num2.textContent);
    let newSum = currentSum + TotalAddNum;
    if (newSum > 21) {
        alert("You lose! hitFault");
        dealer.textContent = `Dealer: €${stakeAmtStored}`;
        resetGame();
    }
    else if (newSum === 21) {
        alert("You got BlackJack! You win!");
        playerName.textContent = `${userName}: €${parseInt(playerName.textContent.split(': €')[1]) + parseInt(stake.textContent.split(': €')[1])}`;
        resetGame();
    }
    else if (newSum < 21){
        sum.textContent = `Sum: ${newSum}`;
    }
}

dealersTurnBtn.addEventListener('click', () => {
    winOrLose();
});

hitBtn.addEventListener('click', () => {
    hit();
});

function resetGame() {
    num1.textContent = 0;
    num2.textContent = 0;

    sum.textContent = `Sum: 0`;
    
    cardsAddedDiv.innerHTML = `<p>Added Card:</p>`;

    stake.textContent = `Stake: €0`
    newCardBtn.style.display = 'none';
    startGame.style.display = 'block';  
    hitBtn.style.display = 'none';
    dealersTurnBtn.style.display = 'none';
}