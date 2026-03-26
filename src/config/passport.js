const passport=require('passport');
const local=require('passport-local');
const jwt=require('passport-jwt');
const bcrypt=require('bcrypt');
const userRepo=require('../repositories/userRepository');

const LocalStrategy=local.Strategy;
const JwtStrategy=jwt.Strategy;
const ExtractJwt=jwt.ExtractJwt;

const SECRET='secretJWT';

passport.use('login',new LocalStrategy({usernameField:'email'},
async(username,password,done)=>{
const user=await userRepo.getUserByEmail(username);
if(!user) return done(null,false);
if(!bcrypt.compareSync(password,user.password)) return done(null,false);
return done(null,user);
}));

passport.use('jwt',new JwtStrategy({
jwtFromRequest:ExtractJwt.fromAuthHeaderAsBearerToken(),
secretOrKey:SECRET
},async(payload,done)=>{
const user=await userRepo.getUserById(payload.userId);
return done(null,user);
}));

module.exports=passport;
