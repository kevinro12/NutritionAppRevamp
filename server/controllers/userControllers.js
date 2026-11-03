const connection=require("../services/userServices");

async function insertUser(req,res)
{
try {
    let {firstname,lastname, email, password}=req.body;
    let rows=await connection.insertUser(firstname,lastname,email,password);
    res.json(rows);
} catch (error) {
    console.log(error);
    res.status(201).json({id: rows});
}
}

module.exports={insertUser};