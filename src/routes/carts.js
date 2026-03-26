const router=require('express').Router();
const passport=require('passport');
const auth=require('../middlewares/auth');

router.post('/add',
passport.authenticate('jwt',{session:false}),
auth(['user']),
(req,res)=>res.send('add to cart'));

module.exports=router;
