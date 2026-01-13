const ex = require("express")
const app = ex()
const zod = require("zod")

const schema = zod.array(zod.number())// for checking the input is number of array or not

app.use(ex.json()) // body parser

app.post('/',function(req,res,next){
    // let email = req.body.email;         // INSTEAD OF
    // let password = req.body.password;
    //    // taking these input here
    let noofkid = req.body.noofkid;    // we will take direct when we send them
   const response = schema.safeParse(noofkid);
 res.send(response)

})
app.listen(2000)