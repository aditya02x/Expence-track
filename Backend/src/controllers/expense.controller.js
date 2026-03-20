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
