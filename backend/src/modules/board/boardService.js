import  * as boardRepository from './boardRepository.js';

export const getAllBoards = async () => {
    return await boardRepository.getAllBoards();
}

export const createBoard = async (data) => {
    return await boardRepository.createBoard(data);
}

export const getBoardById = async (id, employeeId) => {
    return await boardRepository.getBoardById(id, employeeId);
}

export const updateBoard = async (id, data) => {
    return await boardRepository.updateBoard(id, data);
}

export const deleteBoard = async (id) => {
    return await boardRepository.deleteBoard(id);
}