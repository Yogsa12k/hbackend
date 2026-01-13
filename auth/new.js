const express = require("express");
const jwt = require("jsonwebtoken");// gives functions like sign() , verify()
const jwtPassword = "123456";
let msg = "JA MOJ KAR"
var token = jwt.sign({ msg: msg }, "123456");
console.log(token)

// app.use(express.json())
// jwt is used to create tokens

const app = express();


// app.post("/signin", function (req, res) {


    //  var token = jwt.sign({ password: password }, jwtPassword);
//     return res.json({
//       token
//     });
// });

app.get("/signin", function (req, res) {
    const token = req.headers.authorization;
    const decoded = jwt.verify(token, "123456"); 
    const p = decoded.msg;
        res.send(p)
})

app.listen(3000)