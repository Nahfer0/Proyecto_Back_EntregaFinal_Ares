const router=require('express').Router();
const passport=require('passport');
const auth=require('../middlewares/auth');

router.post('/',
passport.authenticate('jwt',{session:false}),
auth(['admin']),
(req,res)=>res.send('create product'));

module.exports=router;
