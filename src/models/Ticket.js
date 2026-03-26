const mongoose=require('mongoose');
const schema=new mongoose.Schema({
code:String,
amount:Number,
purchaser:String
});
module.exports=mongoose.model('Ticket',schema);
