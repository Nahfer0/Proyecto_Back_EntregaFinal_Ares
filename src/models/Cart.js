const mongoose=require('mongoose');
const schema=new mongoose.Schema({
products:[{product:{type:mongoose.Schema.Types.ObjectId,ref:'Product'},quantity:Number}]
});
module.exports=mongoose.model('Cart',schema);
