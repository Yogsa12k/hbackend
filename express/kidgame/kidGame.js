const ex = require("express");
const app = ex()

const users = [{
    kidneys : [{
        ishealthy : false
    }]
}]

app.get('/',function(req , res){
    let noofkid = users[0].kidneys.length;
    let unhealthy = 0;
    for(let i = 0; i<users[0].kidneys.length; i++){
        if(!users[0].kidneys[i].ishealthy){
            unhealthy += 1;
        }
    }
    let healthy = noofkid - unhealthy;
    res.json({
        noofkid,
        unhealthy,
        healthy
    })
})

app.use(ex.json())
app.post('/', function(req , res){
    let newres = req.body.newres;
    users[0].kidneys.push({
        ishealthy : newres
    })

    res.json({
        "msg" : "Done"
    })
})



app.put('/' , function(req , res){
    if(checkerfordelete()){
        for(let i = 0; i<users[0].kidneys.length; i++){
            users[0].kidneys[i].ishealthy = true;
        }
        
        res.json({"msg" : "Success"})
    }
    else{
        res.json({
            "msg" : "are bhai abhi koi kidney kharab nhi hai"
        })
    }
    
})


function checkerfordelete(){
    let trueorfalse = false;
    for(let i = 0; i<users[0].kidneys.length; i++){
        if(!users[0].kidneys[i].ishealthy){
            trueorfalse = true;
        }
    }
    return trueorfalse;
}

app.delete('/', function(req , res){
    if(checkerfordelete()){
        
        let arr = []
        for(let i = 0; i<users[0].kidneys.length; i++){
            if(users[0].kidneys[i].ishealthy){
                arr.push({
                    ishealthy : true
                })
            }
        }  
        users[0].kidneys = arr
        res.json({
            "msg" : "Deleted"
        })
    }
    else{
        res.status(411).json({
            "msg" : "You don't have more unhealthy kidneys"
        })
    }
})

app.listen(2000)
