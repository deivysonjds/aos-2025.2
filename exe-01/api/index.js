const express = require("express")
const app = express()
const dotenv = require("dotenv/config")

const PORT = process.env.PORT || "8080"

app.get("/", (req, res)=>{
    res.send("Bem-vindo ao Express de Deivyson")
})


app.listen(PORT, ()=>{
    console.log(`Server running in https://localhost:${PORT}`)
})