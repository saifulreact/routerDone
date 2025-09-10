const express=require("express");
const ShortUrl = require("../../controllers/shorturl/shorturl");
const shortUrl=express.Router()

shortUrl.post("/shortUrl",ShortUrl)
module.exports=shortUrl;