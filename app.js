const gameBoard = (() => {
    const board = [
        ["","",""],
        ["","",""],
        ["","",""]
    ]

    const markChecks = ["XXX","OOO"]

    const getBoard = () => {
        return board
    }

    const placeOnBoard = (mark,pos) => {
        board[pos[0]][pos[1]] = mark
    }

    const resetBoard = () => {
        board =
        ["","",""],
        ["","",""],
        ["","",""]
    }

    const checkWinCondition = () => {
        if (markChecks.includes("".concat(board[0][0],board[1][1],board[2][2]))) {
            console.log("diagonal good");
        }
        else if (markChecks.includes("".concat(board[0][2],board[1][1],board[2][0]))) {
            console.log("reverse diagonal good");
        }
        else {
            for (let i = 0; i < board.length; i++) {
                if (markChecks.includes(board[i].join(""))) {
                    console.log("horizontal good");
                }
                else if (markChecks.includes("".concat(board[0][i], board[1][i], board[2][i]))) {
                    console.log("vertical good");
                }
            }
        }
    }

    return {getBoard ,placeOnBoard, resetBoard, checkWinCondition}
})();


function player(mark) {
    return {mark}
};

const playerX = player("X")
const playerO = player("O")

const gameLoop = (() => {
    let currentPlayer = playerX

    const switchCurrentPlayer = () => {
        if (currentPlayer == playerX) {
            currentPlayer = playerO
        }
        else {
            currentPlayer = playerX
        }
    }

    const getCurrentPlayer = () => {
        return currentPlayer
    }

    return {switchCurrentPlayer, getCurrentPlayer}
})();

gameBoard.placeOnBoard("X",[0,2])
gameBoard.placeOnBoard("X",[0,1])
gameBoard.placeOnBoard("X",[0,0])
console.log(gameBoard.getBoard()[0])
console.log(gameBoard.getBoard()[1])
console.log(gameBoard.getBoard()[2])
gameBoard.checkWinCondition() 

/* const board = [
    ["1","2","3"],
    ["4","5","6"],
    ["7","8","9"]
]

for (let i = 0; i < board.length; i++) {
    console.log(board[i][i]);
    console.log(board[i][board.length - (i + 1)]);
} */

/* (() => {
const cells = document.querySelectorAll(".available")
cells.forEach((cell)=>{
cell.addEventListener("click",(e)=>{
e.target.innerText = gameLoop.getCurrentPlayer().mark
gameLoop.switchCurrentPlayer()
e.target.removeEventListener()
})
})
})(); */