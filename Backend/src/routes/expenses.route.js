import express from 'express'
import { createExpense, getAnalytics, updateExpense } from '../controllers/expense.controller';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();
router.post('/', protect,createExpense)
router.put("/:id",protect,updateExpense);
router.get('/analytics',protect,getAnalytics)
