const express = require("express");
const jwt = require("jsonwebtoken");// gives functions like sign() , verify()
const jwtPassword = "123456";
// jwt is used to create tokens

const app = express();
const ALL_USERS = [
  {
    username: "harkirat@gmail.com",
    password: "123",
    name: "harkirat singh",
  },
  {
    username: "raman@gmail.com",
    password: "123321",
    name: "Raman singh",
  },
  {
    username: "priya@gmail.com",
    password: "123321",
    name: "Priya kumari",
  },
];

function userExists(username, password) {
  let istrue = false
  for(let i = 0; i < ALL_USERS.length; i++)
  {
    if(ALL_USERS[i].username === username && ALL_USERS[i].password === password){
      istrue = true; // if we found user we'll jump to the next step
      break;
    }
  }
    return istrue;  
  }

app.use(express.json())

app.post("/signin", function (req, res) {
  const username = req.body.username;
  const password = req.body.password;
  
  if (!userExists(username, password)){
    return res.status(403).json({
      msg: "User doesn't exist in our in memory db",
    });
  }

    var token = jwt.sign({ username: username }, jwtPassword);
    return res.json({
      token // this will return token in ghibrish form
    });
  
});

app.get("/signin", function (req, res) {
  const token = req.headers.authorization;

    const decoded = jwt.verify(token, jwtPassword); // this function will check token and the password if everything is right then this will decode that token into original object
    const uname = decoded.username; // will gives decoded username
    
      res.json({
        users : ALL_USERS.filter(function(value){
          if(value.username == uname) return true; // we are sending the right user's details
          else return false
        })
})
})
app.listen(3000)