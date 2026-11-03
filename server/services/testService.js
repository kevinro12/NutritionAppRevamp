const pool=require( "../config/db");
async function getConnection()
{
const [rows]=await pool.query("SELECT 1");
return rows;
}

module.exports={getConnection};