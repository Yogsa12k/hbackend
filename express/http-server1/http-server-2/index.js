const expres = require('express')
const app = expres()
const port = 3001


app.get('/sharvan' , function(req , res){
    res.send('<b>Kyu Re Madarchod Sawan')
})
app.get('/jayesh' , function(req , res){
    res.send(" <b> Takuk Gandu</b>")
})
 
app.listen(port)
