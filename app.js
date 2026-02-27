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
        const board = gameBoard.getBoard()
        document.querySelectorAll(".available").forEach((cell)=>{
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

/* let a = ["1","2","3"]
let b = ["4","5","6"]
let c = ["7","8","9"]

let d = a.concat(b,c)
console.log(d);
console.log(!d.includes(""));
 */