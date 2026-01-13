const ex = require("express")
const app = ex()
app.use(ex.json())
// normal introduction of global catch

app.post('/',function(req,res){
    let noofkid = req.body.noofkid;
    let kidlen = noofkid.length;
    let sumofkid = noofkid[0] + noofkid[1];

if(sumofkid == 2 || sumofkid == 3 || sumofkid == 4)

throw new Error('someerror'); // this will through an error

 res.send('you have ' + kidlen  + ' kidneys and all good')
// else res.send('Dude You are not human ')
})

app.use(function(err,req,res,next){
    res.json({
        msg : "msg of global catch"
        })  
})
app.listen(2000)