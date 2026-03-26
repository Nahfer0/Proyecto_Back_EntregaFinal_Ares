const mongoose=require('mongoose');
const schema=new mongoose.Schema({
title:String,price:Number,stock:Number
});
module.exports=mongoose.model('Product',schema);
