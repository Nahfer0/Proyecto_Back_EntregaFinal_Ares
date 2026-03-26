const mongoose = require('mongoose');
const schema = new mongoose.Schema({
first_name:String,last_name:String,
email:{type:String,unique:true},
age:Number,password:String,
cart:{type:mongoose.Schema.Types.ObjectId,ref:'Cart'},
role:{type:String,default:'user'},
resetToken:String,resetExpires:Date
});
module.exports=mongoose.model('User',schema);
