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
    let nextPlayerXPoint = 0
    let nextPlayerOPoint = 0
    const GREEN = "#07910eff"
    const TRANSPARENT = "#07910e00"
    const roundCounterElement = document.querySelector(".round-counter")
    const playAgainBtn = document.querySelector(".play-again")
    const newGameBtn = document.querySelector(".new-game")
    const playerXPoints = document.querySelectorAll(".x-point")
    const playerOPoints = document.querySelectorAll(".o-point")
    const cells = document.querySelectorAll(".cell")

    const switchCurrentPlayer = () => {
        if (currentPlayer == playerX) {
            currentPlayer = playerO
        }
        else {
            currentPlayer = playerX
        }
    }

    const resetBoardDisplay = () => {
        currentPlayer = playerX
        cells.forEach((e)=>{
            e.innerText = ""
            e.classList.add("empty")
        })
    }

    const progressPoints = (result) => {
        switch (result) {
            case "win":
                if (currentPlayer == playerX) {
                    playerXPoints[nextPlayerXPoint].style.backgroundColor = GREEN
                    nextPlayerXPoint++
                }
                else {
                    playerOPoints[nextPlayerOPoint].style.backgroundColor = GREEN
                    nextPlayerOPoint++
                }
                // New game
                if (nextPlayerXPoint === 3 || nextPlayerOPoint === 3) {
                    roundCounter = 1
                    nextPlayerXPoint = 0
                    nextPlayerOPoint = 0
                    roundCounterElement.innerText = `Player ${currentPlayer.mark} Wins!`
                    playAgainBtn.style.display = "none"
                    newGameBtn.style.display = "block"
                    newGameBtn.addEventListener("click",(e)=>{
                        resetBoardDisplay()
                        gameBoard.resetBoard()
                        e.target.style.display = "none"
                        playAgainBtn.style.display = "block"
                        roundCounterElement.innerText = `Round ${roundCounter}`
                        playerXPoints.forEach((e)=>{
                            e.style.backgroundColor = TRANSPARENT
                        })
                        playerOPoints.forEach((e)=>{
                            e.style.backgroundColor = TRANSPARENT
                        })
                    })
                }
                // Continue existing game
                else {
                    roundCounter++
                    roundCounterElement.innerText = `Player ${currentPlayer.mark} Wins!`
                    playAgainBtn.style.visibility = "visible"
                    playAgainBtn.addEventListener("click", (e)=>{
                        e.target.style.visibility = "hidden"
                        roundCounterElement.innerText = `Round ${roundCounter}`
                        gameBoard.resetBoard()
                        resetBoardDisplay()
                    })
                }
                break
                case "draw":
                    roundCounter++
                    roundCounterElement.innerText = "It's a Draw"
                    playAgainBtn.style.visibility = "visible"
                    playAgainBtn.addEventListener("click", (e)=>{
                        e.target.style.visibility = "hidden"
                        roundCounterElement.innerText = `Round ${roundCounter}`
                        gameBoard.resetBoard()
                        resetBoardDisplay()
                    })
                    break
        }
    }

    const progressBoard = () => {
        cells.forEach((cell)=>{
            cell.addEventListener("click",(e)=>{
                const board = gameBoard.getBoard()
                if (e.target.className.includes("empty")) {
                    const id = e.target.id
                    gameBoard.placeOnBoard(currentPlayer.mark,[id.slice(0,1),id.slice(1)])
                    e.target.innerText = currentPlayer.mark
                    e.target.classList.toggle("empty")
                    let currentWinCondition = gameBoard.checkWinCondition()
                    // draw check
                    if (currentWinCondition == undefined && !(board[0].concat(board[1],board[2]).includes(""))) {
                        currentWinCondition = false
                        
                    }
                    switch (currentWinCondition) {
                        // Win
                        case true:
                            cells.forEach((e)=>{
                                e.classList.remove("empty")
                            })
                            progressPoints("win")
                            break;
                            // Draw
                            case false:
                                progressPoints("draw")
                            break
                        default:
                            switchCurrentPlayer()
                            break;
                    }
                }
            })
        })
    }

    return {progressBoard}
})();

gameLoop.progressBoard()