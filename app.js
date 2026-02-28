const gameBoard = (() => {
    let board = [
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
        board = [
        ["","",""],
        ["","",""],
        ["","",""]
        ]

    }

    const checkWinCondition = () => {
        // diagonal check
        if (markChecks.includes("".concat(board[0][0],board[1][1],board[2][2]))) {
            return true
        }
        // reverse diagonal check
        else if (markChecks.includes("".concat(board[0][2],board[1][1],board[2][0]))) {
            return true
        }
        else {
            for (let i = 0; i < board.length; i++) {
                // horizontal check
                if (markChecks.includes(board[i].join(""))) {
                    return true
                }
                // vertical check
                else if (markChecks.includes("".concat(board[0][i], board[1][i], board[2][i]))) {
                    return true
                }
            }
        }
    }

    return {getBoard, placeOnBoard, resetBoard, checkWinCondition}
})();


function player(mark) {
    return {mark}
};

const playerX = player("X")
const playerO = player("O")

const gameLoop = (() => {
    let currentPlayer = playerX
    let roundCounter = 1
    const roundCounterElement = document.querySelector(".round-counter")
    const playAgainBtn = document.querySelector(".play-again")
    const playerPoints = document.querySelectorAll(".win-point")
    const cells = document.querySelectorAll(".cell")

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

    const displayProgress = () => {
        roundCounter++
        roundCounterElement.innerText = `Player ${getCurrentPlayer().mark} Wins!`
        playAgainBtn.style.visibility = "visible"
        playAgainBtn.addEventListener("click", (e)=>{
            e.target.style.visibility = "hidden"
            roundCounterElement.innerText = `Round ${roundCounter}`
            resetCurrentPlayer()
            gameBoard.resetBoard()
            cells.forEach((e)=>{
                e.innerText = ""
                e.classList.add("empty")
            })
        })
    }

    const displayBoard = () => {
        const board = gameBoard.getBoard()
        cells.forEach((cell)=>{
            cell.addEventListener("click",(e)=>{
                if (e.target.innerText === "") {
                    const id = e.target.id
                    gameBoard.placeOnBoard(getCurrentPlayer().mark,[id.slice(0,1),id.slice(1)])
                    e.target.innerText = getCurrentPlayer().mark
                    e.target.classList.toggle("empty")
                    let currentWinCondition = gameBoard.checkWinCondition()
                    // draw check
                    if (currentWinCondition == undefined && !(board[0].concat(board[1],board[2]).includes(""))) {
                        currentWinCondition = false
                    }            
                    switch (currentWinCondition) {
                        // Win
                        case true:
                            document.querySelectorAll(".empty").forEach((e)=>{
                                e.innerText = "."
                            })
                            console.log("win");
                            displayProgress()
                            break;
                        // Draw
                        case false:
                            console.log("draw");
                            break
                        default:
                            console.log("nothing");      
                            switchCurrentPlayer()
                            break;
                    }
                }
            })
        })
    }

    return {displayBoard}
})();

gameLoop.displayBoard()
