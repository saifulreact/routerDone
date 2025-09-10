const ShortUrl=(req,res)=>{
    const {url}=req.body;
    res.status(200).send("i got it")
    console.log({url})

}
module.exports=ShortUrl;
