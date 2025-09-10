const express=require("express");
const authRoute = require("./auth");
const shortUrl = require("./shortUrl");
const apirouter=express.Router();

apirouter.use("/auth",authRoute)
apirouter.use("/generate",shortUrl)

module.exports=apirouter;