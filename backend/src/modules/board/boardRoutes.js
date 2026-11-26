import express from 'express';
import { createBoard, getAllBoards, getBoardById, updateBoard, deleteBoard } from './boardController.js';

const router=express.Router();

router.get('/boards', getAllBoards);
router.post('/boards', createBoard);
router.get('/boards/:id', getBoardById);
router.put('/boards/:id', updateBoard);
router.delete('/boards/:id', deleteBoard);
