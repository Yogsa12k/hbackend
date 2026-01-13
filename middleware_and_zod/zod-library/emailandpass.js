const express = require("express")
const app = express()
const zod = require("zod")
// simple schema for checking input validation for email and password

const schema = zod.object({
   email: zod.string().email(),
      password : zod.string().min(4)
})


app.use(express.json())

app.post('/',function(req,res){   
      // let email = req.body.email;
      // let password = req.body.password;
      

      const ress = schema.safeParse({
         email : req.body.email,
         password : req.body.password
      });

      res.send(ress);
})
app.listen(3000)
