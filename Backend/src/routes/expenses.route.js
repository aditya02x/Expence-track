import express from 'express'
import { createExpense } from '../controllers/expense.controller'

const router = express.Router();
router.post('/',createExpense);

export default router