const router=require('express').Router();
const passport=require('passport');
const jwt=require('jsonwebtoken');
const bcrypt=require('bcrypt');
const userRepo=require('../repositories/userRepository');
const UserDTO=require('../dto/userDTO');
const mail=require('../services/mail');

const SECRET='secretJWT';

router.post('/register',async(req,res)=>{
const hash=bcrypt.hashSync(req.body.password,10);
const user=await userRepo.createUser({...req.body,password:hash});
res.send(user);
});

router.post('/login',
passport.authenticate('login',{session:false}),
(req,res)=>{
const token=jwt.sign({userId:req.user._id},SECRET,{expiresIn:'1h'});
res.send({token});
});

router.get('/current',
passport.authenticate('jwt',{session:false}),
(req,res)=>{
res.send(new UserDTO(req.user));
});

router.post('/forgot',async(req,res)=>{
const user=await userRepo.getUserByEmail(req.body.email);
const token=jwt.sign({userId:user._id},SECRET,{expiresIn:'1h'});
await userRepo.updateUser(user._id,{resetToken:token});
mail.send(user.email,`http://localhost:8080/reset/${token}`);
res.send('mail sent');
});

router.post('/reset/:token',async(req,res)=>{
const {token}=req.params;
const data=jwt.verify(token,SECRET);
const user=await userRepo.getUserById(data.userId);

if(bcrypt.compareSync(req.body.password,user.password))
return res.send('Same password');

const hash=bcrypt.hashSync(req.body.password,10);
await userRepo.updateUser(user._id,{password:hash});
res.send('updated');
});

module.exports=router;
