require ('dotenv').config();
const express=require("express");
const app= express();
app.use(express.json());

const cors= require("cors");
app.use(cors());

const Userrouter=require("./routes/userRoute");
const Logrouter=require("./routes/logRoute");
const port=process.env.PORT||3000;

app.get("/api/health", (req,res)=>
{
    res.json({status: "ok"});
});   

app.use('/api/users',Userrouter);
app.use('/api/logs', Logrouter)

app.listen(port, ()=>
{
console.log(`App listening on port ${port}`);
});