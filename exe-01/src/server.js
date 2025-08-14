const express = require("express")
const env = require()
const app = express()

const PORT = "8080"
const HOST = "localhost"

app.get("/", (req, res)=>{
    res.send("Home")
})

app.get("/teste", (req, res)=>{
    res.send("Testando")
})

app.listen(PORT, ()=>{
    console.log(`Server running in https://${HOST}:${PORT}/`)
})