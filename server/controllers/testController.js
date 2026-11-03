const connection=require("../services/testService");

async function connectionTest(req,res)
{
try {
    let rows=await connection.getConnection();
    res.json(rows);
} catch (error) {
    console.log(error);
    res.status(500).json({error:"Database connection failed"});
}
}

module.exports={connectionTest};