const express = require('express');
const cors    = require('cors');
require('dotenv').config();

const DB    = require('./DB/dbconnection');
const Auth = require('./Route/auth');
const User = require('./Route/user');
const app     = express();
const SERVERPORT    = process.env.SERVERPORT || 3000;
app.use(express.json());
app.use(cors());

app.use('/api/auth',Auth);
app.use('/api/user',User);


app.listen(SERVERPORT,()=>console.log("Server Running Port 3000"))