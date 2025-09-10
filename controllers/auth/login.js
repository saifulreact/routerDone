const login=(req,res)=>{
    const{email,pass}=req.body;
    res.status(200).send({email,pass},"login successful here")
}
module.exports=login;