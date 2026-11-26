const boards =[
    {id: 1,name: 'Project Board'},
    {id: 2,name: 'Personal Board'},
    {id: 3,name: 'Team Board'},
];
    
export const getAllBoards = async () => {
    return boards;
}

export const createBoard = async (name) => {
    const newBoard = {id: boards.length + 1, name};
    boards.push(newBoard);
    return newBoard;
}

export const getBoardById = async (id) => {
    return boards.find(boards => boards.id === id);
}

export const updateBoard = async (id, name) => {
    const board = boards.find(board => board.id === id);
    if(board){
        board.name = name;
        return board;
    }
}

export const deleteBoard = async (id) => {
    const boardIndex = boards.findIndex(board => board.id === id);
    if(boardIndex !== -1){
        return boards.splice(boardIndex, 1)[0];
    }
}