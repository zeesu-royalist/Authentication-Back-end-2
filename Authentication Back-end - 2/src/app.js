const express = require('express');
const userModel = require('../models/user')
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')
const app = express();

const path = require('path');
const cookieParser = require('cookie-parser');

app.use(express.json());   // JSON data ko read karne ke liye 
app.use(express.urlencoded({ extended: true })); // Form data ke liye
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, '../public')));
app.use(cookieParser());

app.get('/', (req, res) => {
    res.render('signUp');
});

app.post('/create', (req, res) => {
    let { username, email, password, age } = req.body

    bcrypt.genSalt(10, function (err, salt) {
        bcrypt.hash(password, salt, async (err, hash) => {
            let createdUser = await userModel.create({
                username,
                email,
                password: hash,
                age
            })
            
            let token = jwt.sign({email}, "secret_key");
            res.cookie("token", token);
            res.send(createdUser);
        });
    });
})


app.get('/login', (req, res) => {
    res.render('logIn');
})
app.post('/login', async (req, res) => {
    let user = await userModel.findOne({email: req.body.email});
    if(!user) return res.send(`Something went wrong...`);

    bcrypt.compare(req.body.password, user.password, (err, result) => {
        if(result) {
            let token = jwt.sign({email: user.email}, "secret_key");
            res.cookie("token", token);
            res.send(`<h1>Wellcome ${user.username}</h1>`)
        } else res.send(`<h1>You can't login :(</h1>`)
    });
});


app.get('/logout', (req, res) => {
    res.cookie("token", "");
    res.redirect('/');
})


module.exports = app;