const ex = require("express")
const app = ex()
function checkforusername(req,res,next){
    if(req.headers.username != 'yk' || req.headers.pass != 123){
        res.status(411).json({msg : "invaild username or password"})
    }
    else{
        next() // if i do not write next here control never goes to next function that is for kidney cheking
    }
}
//instead of writing whole logic inside the request we created function that is middleware it checks
function checkforkidneys(req,res,next){
    if(req.query.id != 1 && req.query.id != 2){
        res.status(411).json({msg : "You are not human"})
    }
    else{
        next()
    }
}

// this is middleware   this is for username and this is for kidney checks 
app.get('/check' , checkforusername , checkforkidneys  ,function(req , res){
    let kidid = req.query.id;
    let username = req.headers.username;
    let pass = req.headers.pass;


    res.send('everything is OK')
})
app.listen(2000)