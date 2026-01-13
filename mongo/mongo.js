const mongoose = require("mongoose")
const express = require("express")
const app = express()

mongoose.connect("mongodb+srv://Yogsa12k:89988998ykk@yogesh.lat1cjq.mongodb.net/")

const user = mongoose.model('table1', {name : String , email : String , password : String}) // table1 is our table name
app.use(express.json())

app.post("/" , async function(req,res){

    const name = req.body.name;
    const username = req.body.username;
    const password = req.body.password;

    let userexists = await user.findOne({email : username}) // will return promise so await
    if(userexists){
        return res.status(404).send('user already exists')
    }

    const u1 = new user({
        name : name,
        email : username,
        password : password
    })

    u1.save();
    res.send("user created successfully")
})

app.listen(2000)
