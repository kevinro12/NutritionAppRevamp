const connection=require("../services/userService");

async function insertUser(req,res)
{
try {
    let {firstname,lastname, email, password}=req.body;
    let rows=await connection.insertUser(firstname,lastname,email,password);
    res.status(201).json({id: rows});
} catch (error) {
    console.log(error);
    res.status(500).json({error: "Could not create user"});
}
}

module.exports={insertUser};