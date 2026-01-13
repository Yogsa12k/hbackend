const express = require("express");
const jwt = require("jsonwebtoken");// gives functions like sign() , verify()
const jwtPassword = "123456";

// jwt is used to create tokens

const app = express();
const ALL_USERS = [
  {
    password: "123"
  }
];


app.use(express.json())

app.post("/signin", function (req, res) {
  const password = req.body.password;
 
    var token = jwt.sign({ pass: password }, "123456");
    return res.json({
      token
    });
});


app.get("/signin", function (req, res) {
  const token = req.headers.authorization;

    const decoded = jwt.verify(token, "123456"); 
    console.log(decoded)
    const p = decoded.pass; // will gives decoded username
    if(p == ALL_USERS[0].password){
        res.send(p)
    }
    else{
        res.send("You entered wrong password")
    }
})

app.listen(3000)