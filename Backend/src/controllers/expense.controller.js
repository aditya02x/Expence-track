import e from "express";
import Expense from "../models/expence.model.js";

export const createExpense = async (req,res)=>{
    try {
        const {title,amount,category,date} =req.body

    if(!title || !amount || !category || !date){
        return res.status(400).json({message:"All fields are reuired"})
    }

   const  newExpenses = new Expense({
        title,
        amount,
        category,
        date,
        user:req.user._id
    })
    //save data
    await newExpenses.save()
    return res.status(201).json({message:"Expense created Sucessfuly"})
  
        
    } catch (error) {
        console.error(error);
        return res.status(500).json({message:"Internal Server Error"})
        
    }
}

export const getExpenses = async (req,res)=>{
    try {

        //fetch only logged in data
      const expenses = await  Expense.find({user: req.user._id}).sort({date:-1})

      return res.status(200).json({
        success:true,
        count:expenses.length,
        data:expenses
      })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
  success: false,
  message: "Internal Server Error"
})
        
        
    }
}

export const updateExpense = async (req,res)=>{
    //find expens
   try {
     const expense = await Expense.findById(id)

    if(!expense){
        return res.status(404).json({
            message:"No Expense Found"
        })
    }

    const realowner = await expense.user.toString() !== req.user._id

    if(!realowner){
        return res.status(403).json.({message:"NOT AUTHORIZED"})
    }
    
   } catch (error) {
    console.log(error)
}