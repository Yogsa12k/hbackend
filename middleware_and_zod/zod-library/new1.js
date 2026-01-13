
const zod = require("zod")
const e = require("express")
const app = e()
// zod inside the middleware for checking input validation

function middle1 (req,res,next){
    const schema = zod.string().email()
    const response = schema.safeParse(req.body.email)
    if(response.success){
        next()
    }

    else{
        res.send("invalid email address")
    }
}

app.use(e.json())

app.use(middle1)
app.post('/' , function(req, res){
    res.send("everything is fine")
})

app.listen(2000)