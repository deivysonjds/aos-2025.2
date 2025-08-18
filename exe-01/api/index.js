const express = require("express")
const app = express()
const dotenv = require("dotenv/config")

const PORT = process.env.PORT ? process.env.PORT : "8080"
const HOST = process.env.HOST ? process.env.HOST : "localhost"

app.get("/", (req, res)=>{
    res.send("Home")
})

app.get("/teste", (req, res)=>{
    res.send("Testando")
})

app.listen(PORT, ()=>{
    console.log(`Server running in https://${HOST}:${PORT}/`)
})