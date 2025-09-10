const registration=(req,res)=>{
    const {name,email,pass}=req.body;
    res.status(200).send({name,email,pass})

}
module.exports=registration;