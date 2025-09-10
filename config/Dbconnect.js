const mongoose=require("mongoose")
const dbconnect=()=>{
mongoose.connect('mongodb+srv://SepterberTen:kwZAuA94PlGu5ScM@cluster0.gqdqxhw.mongodb.net/SeptemberTen?retryWrites=true&w=majority&appName=Cluster0')
  .then(() => console.log('Connected!'));
}
module.exports=dbconnect;