const express = require('express');
const taskRouter = require('./routes/task')

const app=express();

app.use(express.json());

app.use('/test',(req,res)=>{
    res.status(201).json({msg:'Test route'})
})

app.use((req,res)=>{
res.status(400).json({msg:'Unknown route'})
})

app.use('/tasks',taskRouter);

app.listen(8000,()=>{
    console.log('Server started at port 8000')
})