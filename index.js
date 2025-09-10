const express=require("express")
const app=express()
const router = require("./router");
const port=9000
app.use(express.json());
app.use(router)
let ejs = require('ejs');
app.set("view engine", "ejs");

app.listen(port,()=>{
    console.log(`server is running here ${port}`)
})
