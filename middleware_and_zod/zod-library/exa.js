const zod = require("zod")
const express = require("express");
const app = express()

// here we are taking input email and password from post request

app.use(express.json())
app.post('/validation' , (req, res) => {
    let input = req.body;

const schema = zod.object({
    email : zod.string().email(), 
    password : zod.string().min(4)
})

const response = schema.safeParse(input);

if(!response.success){
    res.json({
        msg : "Enter valid email or password"
    })
}
else{
    res.send(response)
}

})



app.listen(2000);