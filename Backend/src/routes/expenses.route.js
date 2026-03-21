import express from 'express'
import { createExpense, getAnalytics, updateExpense } from '../controllers/expense.controller';


const router = express.Router();
router.post('/',createExpense)
router.put("/:id",updateExpense);
router.get('/analytics',getAnalytics)
