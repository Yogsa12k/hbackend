const app = require("express")
const ex = app()
let cnt = 1;

function counter(req,res,next){
    res.send('done');
    console.log(cnt++)
    // next()
}

ex.use(counter) // this is body parse : we also used this to send post request

ex.get('/', function(req ,res){
    res.send("finally")
})

ex.listen(2000)