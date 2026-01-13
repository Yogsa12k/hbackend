const ex = require("express")
const app = ex()

// just another way of cheking user auth
// first we are checking username and password 
// if the first checkup pass then and only we will check for the number of kidneys else we will return with response 

app.get('/',function(req,res,next){
        if(req.headers.username == "yk" && req.headers.pass == 123){
            if(req.query.id == 1 || req.query.id == 2){
                next();
                console.log("everything is okay")
            }
            else{
                res.status(411).json({
                msg : "You are not human"
               })
            }
        }
        else{
                 res.status(411).json({
                 msg : "User Does'nt Exists"
                })
        }
}

, function(req,res){
    let kidid = req.query.id;
    let username = req.headers.username;
    let pass = req.headers.pass;
    
    res.send("everything is ok");
})
app.listen(2000)
