const ex = require("express")
const app = ex()
app.get('/',function(req , res){
    let kidid = req.query.id;
    let username = req.headers.user;
    let pass = req.headers.pass;

    if(kidid  != 1 && kidid != 2){
        res.status(411).json(
          "you are not human dude"
        )
        return;
    }

    if(username != "yk" || pass != "123"){
        res.status(411).json({
            "msg" : "user does'nt exists"
        });
        return;
    }
    res.send('everything is OK')
})
app.listen(2000)