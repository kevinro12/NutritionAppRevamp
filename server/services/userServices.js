const pool=require("../config/db");
async function insertUser(name, lastname,email,password){
try{
const sql ="INSERT INTO users (firstname, lastname, email, password) VALUES (?, ?, ?, ?)";
const values=[name, lastname, email, password];
const [result]=await pool.execute(sql,values);
console.log("Query inserted succesfully");

if (result.affectedRows === 0) throw new Error("Insert failed");
return result.insertId;

}catch(error){
    console.error("error executing insert query:", error.message);
    throw error;
}
}
module.exports={insertUser};