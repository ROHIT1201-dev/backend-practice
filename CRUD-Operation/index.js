import express from "express";

const app=express();
app.use(express.json());
let tasks=[];


app.post("/tasks",(req,res)=>{
    const task = {id:tasks.length+1,...req.body};

    tasks.push(task);
    res.status(200).json(task);
})

app.get("/tasks",(req,res)=>{
    res.status(200).json(tasks);
})
app.put("/tasks/:id",(req,res)=>{
    const id =parseInt(req.params.id);

    const task=tasks.find(e => e.id===id);
    if(!task) return res.status(404).json({error:"task not find"});
    Object.assign(task, req.body);
  res.json(task);
});

app.delete("/tasks/:id",(req,res)=>{
    tasks = tasks.filter(t => t.id !== parseInt(req.params.id));
  res.status(204).end();
})

app.listen(3000, () => console.log("Server running on http://localhost:3000"));