require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const passport = require('passport');

require('./src/config/passport');

const sessionsRouter = require('./src/routes/sessions');
const cartsRouter = require('./src/routes/carts');
const productsRouter = require('./src/routes/products');

const app = express();

mongoose.connect(process.env.MONGO_URL)
.then(()=>console.log('DB connected'))
.catch(err=>console.log(err));

app.use(express.json());
app.use(passport.initialize());

app.use('/api/sessions', sessionsRouter);
app.use('/api/carts', cartsRouter);
app.use('/api/products', productsRouter);

app.listen(8080, ()=>console.log('Running 8080'));
