const ex = require("express")
const app = ex()
app.use(ex.json())
app.post("/" , function(req , res){
    const kidneys = req.body.noofkid;
    const len = kidneys.length;
    res.send('your kidney length is ' + len)
})

app.listen(2000)