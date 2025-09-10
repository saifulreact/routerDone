const mongoose=require("mongoose")
const UserSchema=mongoose.Schema({
    shortUrl:{
        type:String,
        required:true
    },
    shortId:{
        type:String,
        required:true
    }
})


module.exports= mongoose.model("shortrul",UserSchema)