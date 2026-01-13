const mongoose = require("mongoose")

mongoose.connect("mongodb+srv://Yogsa12k:89988998ykk@yogesh.lat1cjq.mongodb.net/")
const user = mongoose.model('users', {name : String , email : String , password : String}) // schema for fields
// this data will actually goes into database

const u1 = new user({
    name : "Yogesh",
    email: "erui@gmail.com",
    password : "123red"
})
u1.save();
