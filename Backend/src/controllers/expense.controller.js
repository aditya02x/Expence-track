import e from "express";
import Expense from "../models/expence.model.js";

export const createExpense = async (req,res)=>{
    try {
        const {title,amount,category,date} =req.body;

    

    if(!title || !amount || !category || !date){
        return res.status(400).json({message:"All fields are reuired"})
    
    }
    if(amount<=500){
        return res.status(400).json({message:"Amount must be positive"})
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
    
    const {title,amount,category,date}=req.body
    const expense = await Expense.findById(req.params.id);
    if(!expense){
        return res.status(404).json({message:"No Expense Found"});

    }
    //check ownership
    if(expense.user.toString() !== req.user._id.toString()){
        return res.status(403).json({
            message:"Not Authorized"
        });

    
    }
    //update field only if provided
    expense.title = title || expense.title;
    expense.amount = amount || expense.amount;
    expense.category = category || expense.category;
    expense.date = date || expense.date;

    await expense.save();

    return res.status(200).json({
        message:"Expense Updated",
        expense,
    })
  } catch (error) {
    console.log(error);
    return res.status(500).json({
        message:"Internal Server Error"
    })
    
  }
}
export const deleteExpense = async (req,res)=>{
    try {
        //find user
        
        const expense = await Expense.findById(req.params.id)
        if(!expense){
             return res.status(404).json({message:"No Expense Found"});

        }
        if(expense.user.toString() !== req.user._id.toString()){
            return res.status(403).json({
            message:"Not Authorized"
        });

       


        }
         await expense.deleteOne()
        return res.status(200).json({
  message: "Expense deleted"
});

        
    } catch (error) {
        console.log(error);
    return res.status(500).json({
      message: "Internal Server Error",
    });
    }
}

export const getAnalytics = async (req, res) => {
  try {
    const result = await Expense.aggregate([
      { $match: { user: req.user._id } },
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" }
        }
      }
    ]);

    const byCategory = result.map(item => ({
      category: item._id,
      total: item.total
    }));

    const total = byCategory.reduce((acc, item) => acc + item.total, 0);

    return res.status(200).json({
      total,
      byCategory
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};