require ('dotenv').config();
const express=require("express");
const app= express();
app.use(express.json());
const routerfromRoute=require("./routes/testRoute")
const port=process.env.PORT||3000;

app.get("/api/health", (req,res)=>
{
    res.json({status: "ok"});
});   

app.use('/api/test',routerfromRoute);

app.listen(port, ()=>
{
console.log(`App listening on port ${port}`);
});