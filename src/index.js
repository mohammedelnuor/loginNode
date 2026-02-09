const ecpress = require('express');
const path = require('path');
const bcrypt = require('bcrypt');
const collection = require('./config');
const { register } = require('module');



const app = ecpress();
app.use(ecpress.json());

app.use(ecpress.urlencoded({ extended: false }));

// use EJS as the viw engine

app.set('view engine', 'ejs');
app.get('/', (req, res) => {
    res.render('Login');
});

app.get("/signup", (req, res) => {
    res.render('Signup');

});






// registe user
app.post("/signup", async (req, res) => {
 
  

    const data = {
  name: req.body.usrname,
  password: req.body.psssword
};



 const userdata = await collection.insertMany(data);

    
    console.log(userdata);
});




const port = 5000;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

