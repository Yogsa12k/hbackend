const ex = require("express")
const app = ex()
const zod = require("zod")


// this is the schema that checks email must be of string
// and the password must be of string
// and lastly the noofkid must be an array of numbers
const schema = zod.object({
    email : zod.string(),
    password : zod.string(),
    noofkid : zod.array(zod.number())
})

// const schema = zod.array(zod.number())// for checking the input is number of array or not

app.use(ex.json()) // body parser

app.post('/',function(req,res,next){
    // let email = req.body.email;         // INSTEAD OF
    // let password = req.body.password;   // taking these input here
    // let noofkid = req.body.noofkid;    // we will take direct when we send them
    const response = schema.safeParse({
        email:req.body.email,            // like here we are taking email
        password:req.body.password,        //      AND
        noofkid:req.body.noofkid          //     SO   ON
    })    


    if(!response.success){
        res.status(411).json({
            msg : "Something really went wrong" // if input is invalid
                   })
    }

    else{
        // if all the three inputs are valid(satisfy our conditions) then we send true response
        res.send({
            response
        })
    }
})

app.listen(2000)