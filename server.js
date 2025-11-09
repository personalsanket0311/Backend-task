const express = require('express')
const taskroute = require('./routes/task-route')

const app = express()

const PORT =3005;

app.use(express.json())

app.use("/tasks",taskroute )

app.get("/",(req,res)=>{
    res.send("API is running")
})

app.listen(PORT,()=>{
    console.log(`Server Started on http://localhost:${PORT}`)
})