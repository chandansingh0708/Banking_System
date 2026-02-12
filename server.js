require("dotenv").config();

const app=require("./src/app");
const Database=require("./confiq/db");

Database();

app.get("/",(req,resp)=>{
    resp.send("Hii chandan")
})

app.listen(5000,()=>{
    console.log("http://localhost:5000");
}) 