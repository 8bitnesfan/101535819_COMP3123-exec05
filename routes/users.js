const express = require('express');
const fs = require('fs');
const path = require('path');

const routerUser = express.Router();

/*
- Return all details from user.json file to client as JSON format
*/
routerUser.get('/profile', (req, res) => {
  res.send('This is profile router');
});



/*
- Modify /login router to accept username and password as JSON body parameter
- Read data from user.json file
- If username and  passsword is valid then send resonse as below 
    {
        status: true,
        message: "User Is valid"
    }
- If username is invalid then send response as below 
    {
        status: false,
        message: "User Name is invalid"
    }
- If passsword is invalid then send response as below 
    {
        status: false,
        message: "Password is invalid"
    }
*/
routerUser.post('/login', (req, res) => {
  const { username, password } = req.body;

  // Load and parse the user.json file
  const usersPath = path.join(__dirname, '../user.json');
  const users = JSON.parse(fs.readFileSync(usersPath, 'utf-8'));

  // Find the user by username
  const user = users.find(u => u.username === username);

  if (!user) {
    return res.json({
      status: false,
      message: "User Name is invalid"
    });
  }
  if (user.password !== password) {
    return res.json({
      status: false,
      message: "Password is invalid"
    });
  }

  return res.json({
    status: true,
    message: "User Is valid"
  });
});

/*
- Modify /logout route to accept username as parameter and display message
    in HTML format like <b>${username} successfully logout.<b>
*/
routerUser.get('/logout', (req, res) => {
  const username = req.query.username;

  if (!username) {
    return res.send('<b>Username is required to logout.</b>');
  }

  res.send(`<b>${username} successfully logged out.</b>`);
});


module.exports = routerUser;