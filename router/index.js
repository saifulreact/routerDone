const express=require("express");
const apirouter = require("./api");
const router=express.Router();


router.use("/api/v1",apirouter)
router.use((req,res)=>{
    res.status(400).send({error:"Not found page "})
})

module.exports=router;