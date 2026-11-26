import * as boardService from './boardService.js';

export const getAllBoards = async (req, res) => {
    try{
        const boards = await boardService.getAllBoards();
        res.status(200).json(boards);
    }
    catch(error){
        res.status(500).json({ message: 'Error fetching boards' });
    }
}

export const createBoard = async (req,res) => {
    const {name} = req.body;
    if(!name){
        return res.status(400).json({ message: 'Board name is required' });
    }
    try{
        const board = await boardService.createBoard(name);
        res.status(201).json(board);
    }
    catch(error){
        res.status(500).json({ message: 'Error creating board' });
    }
}

export const getBoardById = async (req,res) => {
    const {id} = req.params;
    
    const board = await boardService.getBoardById(parseInt(id));
    if(!board){
        return res.status(404).json({ message: 'Board not found' });
    }
    res.status(200).json(board);
}

export const updateBoard = async (req,res) => {
    const {id} = req.params;
    const {name} = req.body;
    
    const board = await boardService.updateBoard(parseInt(id), name);
    if(!board){
        return res.status(404).json({ message: 'Board not found' });
    }
    res.status(200).json(board);
}

export const deleteBoard = async (req,res) => {
    const {id} = req.params;
    
    const board = await boardService.deleteBoard(parseInt(id));
    if(!board){
        return res.status(404).json({ message: 'Board not found' });
    }
    res.status(200).json({ message: 'Board deleted successfully' });
}