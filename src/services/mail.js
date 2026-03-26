const nodemailer=require('nodemailer');
const transport=nodemailer.createTransport({jsonTransport:true});
module.exports.send=(to,link)=>{
transport.sendMail({
to,subject:'Reset password',
html:`<a href="${link}">Reset</a>`
},(err,info)=>console.log(info.message));
};
