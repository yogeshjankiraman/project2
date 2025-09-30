const express = require("express");
const app = express();
const port = 3000;

function gcd (a,b) {
    if (!b) return a;
    return gcd (b,a %b);
}

app.get("/gcd",(req,res) => {
    const {a,b}=req.query;
    if(!a || !b || isNaN(a) || isNaN(b))
    {
        return res.status(400),express.json({error:"please provide two valid number (a,b)"});
    }
    const num1 = parseInt(a);
    const num2 = parseInt(b);
    const result = gcd(num1, num2);

    res.json({number1:num1,number2:num2,gcd:result});   
})

app.listen(port,()=>{
    console.log("server running at http://localhost:3000")
})