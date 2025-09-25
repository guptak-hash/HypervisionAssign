const express = require('express');
const {Task,tasks} = require('../models/task')

const router = express.Router();

router.post('/',async(req,res)=>{
    try{
         const {title,description,dueDate}=req.body;
    const task = new Task(title,description,dueDate);
    tasks.push(task)
    res.status(201).json(task);
    }catch(err){
        res.status(400).json({msg:err})
    }
   
});

module.exports=router;