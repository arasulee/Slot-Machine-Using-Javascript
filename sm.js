const prompt = require('prompt-sync')();

const ROWS = 3;
const COLS = 3;

const SYMBOLS_COUNT = {
    "A": 2,
    "B": 4,
    "C": 6,
    "D": 8,
};

const SYMBOLS_VALUES = {
    "A": 5,
    "B": 4,
    "C": 3,
    "D": 2,
};



const deposit = () => {
    while (true) {     
        const Amount = prompt('Enter deposit amount: ');
        const numberAmount = parseFloat(Amount);
        
        if (isNaN(numberAmount) || numberAmount <= 0) {
            console.log('Invalid deposit amount. Please enter a positive number.');
        } 
        else {
            return numberAmount;
        }
    }
};

const getNumberOfLines = () => {
    while (true) {
        const lines = prompt('Enter the Number of lines to bet on (1-3): ');
        const numberOfLines = parseInt(lines);

        if (isNaN(numberOfLines) || numberOfLines < 1 || numberOfLines > 3) {
            console.log('Invalid number of lines. Please enter a number between 1 and 3.');
        } 
        else {
            return numberOfLines;
        }
    }
};

const getBet = (Balance, lines) => {
    while (true) {
        const bet = prompt(`Enter your bet amount per line (1-${Balance}): `);
        const NumberBet = parseFloat(bet);

        if (isNaN(NumberBet) || NumberBet <= 0 || NumberBet > Balance / lines) {
            console.log(`Invalid bet amount.`);
        } 
        else {
            return NumberBet;
        }
    }
};

const spin = () => {
    const symbols = [];
    for (const [symbol, count] of Object.entries(SYMBOLS_COUNT)) {
        for (let i = 0; i < count; i++) {
            symbols.push(symbol);
        }
    }
    const reels = [];
    for (let i = 0; i < COLS; i++) {
        reels.push([]);
        const reelSymbols = [...symbols];
        for (let j = 0; j < ROWS; j++) {
            const selectedSymbol = reelSymbols.splice(Math.floor(Math.random() * reelSymbols.length), 1)[0];
            reels[i].push(selectedSymbol);
            reelSymbols.splice(reelSymbols.indexOf(selectedSymbol), 1);
        }
    }
    return reels;
};

const transpose = (reels) => {
    const rows = [];

    for (let i = 0; i < ROWS; i++) {
        rows.push([]);
        for (let j = 0; j < COLS; j++) {
            rows[i].push(reels[j][i]);
        }
    }
    return rows;
};

const printRows = (rows) => {
    for (const row of rows) {
        let rowString = '';
        for (const [i, symbol] of row.entries()) {
            rowString += symbol;
            if (i < row.length - 1) {
                rowString += ' | ';
            }
        }
        console.log(rowString);
    }
};

const getWinnings = (rows, bet, lines) => {
    let winnings = 0;
    for (let row = 0; row < lines; row++) {
        const symbols = rows[row];
        let allSame = true;

        for (const symbol of symbols) {
            if (symbol !== symbols[0]) {
                allSame = false;
                break;
            }
        }
        if (allSame) {
            winnings += bet * SYMBOLS_VALUES[symbols[0]];
        }
    }
    return winnings;
};

const Game = () => {
    let Balance = deposit();

    while (true) {
    console.log(`Your current balance is: $${Balance}`);
    const NumberOfLines = getNumberOfLines();
    const Bet = getBet(Balance, NumberOfLines);
    Balance -= Bet * NumberOfLines;
    const reels = spin();
    const rows = transpose(reels);
    printRows(rows);
    const winnings = getWinnings(rows, Bet, NumberOfLines);
    Balance += winnings;
    console.log(`You won: $${winnings}`);

    if (Balance <= 0) {
        console.log('You have run out of money!');
        break;
    }

    const playAgain = prompt('Do you want to play again? (yes/no): ').toLowerCase();
    if (playAgain === 'no') {
        console.log('Thanks for playing!');
        break;
    }

}
};

Game();