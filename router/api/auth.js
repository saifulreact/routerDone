const express=require("express");
const registration = require("../../controllers/auth/registration");
const login = require("../../controllers/auth/login");
const authRoute=express.Router();

authRoute.post("/Registration",registration)

authRoute.post("/Login",login)
module.exports=authRoute;