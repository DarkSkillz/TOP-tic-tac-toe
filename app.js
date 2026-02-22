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

    return {getBoard ,placeOnBoard, resetBoard}
})()

