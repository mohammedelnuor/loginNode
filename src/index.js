const ecpress = require('express');
const path = require('path');
const bcrypt = require('bcrypt');



const app = ecpress();

// use EJS as the viw engine

app.set('view engine', 'ejs');
app.get('/', (req, res) => {
    res.render('Login');
});

app.get("/signup", (req, res) => {
    res.render('Signup');

});







const port = 5000;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

