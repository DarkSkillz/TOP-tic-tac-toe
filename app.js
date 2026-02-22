const gameBoard = (() => {
    const board = [
        ["","",""],
        ["","",""],
        ["","",""]
    ]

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
        if (board) {
            
        }
    }

    return {getBoard ,placeOnBoard, resetBoard}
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

/* (() => {
    const cells = document.querySelectorAll(".available")
    cells.forEach((cell)=>{
        cell.addEventListener("click",(e)=>{
            e.target.innerText = gameLoop.getCurrentPlayer().mark
            gameLoop.switchCurrentPlayer()
            e.target.removeEventListener()
        })
    })
})();
 */