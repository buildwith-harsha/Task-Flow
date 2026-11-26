import  * as boardRepository from './boardRepository.js';

export const getAllBoards = async () => {
    return await boardRepository.getAllBoards();
}

export const createBoard = async (name) => {
    return await boardRepository.createBoard(name);
}

export const getBoardById = async (id) => {
    return await boardRepository.getBoardById(id);
}

export const updateBoard = async (id, name) => {
    return await boardRepository.updateBoard(id, name);
}

export const deleteBoard = async (id) => {
    return await boardRepository.deleteBoard(id);
}