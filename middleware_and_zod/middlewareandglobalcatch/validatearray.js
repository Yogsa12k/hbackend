// Check if the given input is array of numbers or not

const zod = require("zod")
const schema = zod.array(zod.number())
function checkbro(arr){
    const response = schema.safeParse(arr)
    if(response) console.log(response)
    else console.log('input is not purely array of numbers')
}
checkbro(["1",2,3])