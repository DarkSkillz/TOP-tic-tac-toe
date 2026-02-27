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
            return true
        }
        else if (markChecks.includes("".concat(board[0][2],board[1][1],board[2][0]))) {
            return true
        }
        else {
            for (let i = 0; i < board.length; i++) {
                if (markChecks.includes(board[i].join(""))) {
                    return true
                }
                else if (markChecks.includes("".concat(board[0][i], board[1][i], board[2][i]))) {
                    return true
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

    const resetCurrentPlayer = () => {
        currentPlayer = playerX
    }

    const displayBoard = () => {
        document.querySelectorAll(".available").forEach((cell)=>{
            cell.addEventListener("click",(e)=>{
                if (e.target.innerText === "") {
                    const id = e.target.id
                    gameBoard.placeOnBoard(getCurrentPlayer().mark,[id.slice(0,1),id.slice(1)])
                    e.target.innerText = getCurrentPlayer().mark
                    e.target.classList.toggle("empty")
                    const currentWinCondition = gameBoard.checkWinCondition()
                    switch (currentWinCondition) {
                        case true:
                            console.log("Player", getCurrentPlayer().mark, "Wins!");
                            document.querySelectorAll(".empty").forEach((e)=>{
                                e.innerText = "."
                            })
                            break;
                        default:
                            switchCurrentPlayer()
                            break;
                    }
                }
            })
        })
    }

    return {switchCurrentPlayer, getCurrentPlayer, resetCurrentPlayer, displayBoard}
})();

/* const board = [
    ["1","2","3"],
    ["4","5","6"],
    ["7","8","9"]
]

for (let i = 0; i < board.length; i++) {
    console.log(board[i][i]);
    console.log(board[i][board.length - (i + 1)]);
} */
/* 
(() => {
    const cells = document.querySelectorAll(".available")
    cells.forEach((cell)=>{
        cell.addEventListener("click",(e)=>{
            gameBoard.placeOnBoard(gameLoop.getCurrentPlayer().mark,e.target.id)
            gameBoard.checkWinCondition()
        })
    })
})(); */

gameLoop.displayBoard()
