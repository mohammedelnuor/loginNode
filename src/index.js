const ecpress = require('express');
const path = require('path');
const bcrypt = require('bcrypt');



const app = ecpress();

app.set('view engine', 'ejs');






const port = 5000;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

