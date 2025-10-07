const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const userRouter = require('./routes/users');


// Add User Router
app.use('/api/v1/user', userRouter);

/*
- Create new html file name home.html 
- add <h1> tag with message "Welcome to ExpressJs Tutorial"
- Return home.html page to client
*/
app.get('/home', (req, res) => {
  res.sendFile(path.join(__dirname, 'home.html'));
});


/*
Add error handling middleware to handle below error
- Return 500 page with message "Server Error"
*/
app.use((err, req, res, next) => {
  console.error(err.stack); // Optional: logs the error
  res.status(500).send('Server Error');
});

const PORT = process.env.PORT || 8081;
app.listen(PORT, () => {
  console.log(`Web Server is listening at port ${PORT}`);
});

app.get('/profile', (req, res) => {
  const userFilePath = path.join(__dirname, 'user.json');

  fs.readFile(userFilePath, 'utf-8', (err, data) => {
    if (err) {
      console.error('Error reading user.json:', err);
      return res.status(500).json({ error: 'Server Error' });
    }

    const user = JSON.parse(data);
    res.json(user);
  });
});