const pool=require("../config/db");
const bcrypt=require ("bcryptjs");
async function insertUser(name, lastname,email,password){
try{
const sql ="INSERT INTO users (firstname, lastname, email, password) VALUES (?, ?, ?, ?)";
const hashedpassword=await bcrypt.hash(password,10);
const values=[name, lastname, email, hashedpassword];
const [result]=await pool.execute(sql,values);
console.log("Query inserted succesfully");
if (result.affectedRows === 0) throw new Error("Insert failed");
return result.insertId;

}catch(error){
    console.error("error executing insert query:", error.message);
    throw error;
}
}


async function getUserById(id)
{
try{
const sql="SELECT id, firstname, lastname, email, created_at, calories_limit, protein_limit, carbs_limit, fat_limit, sugar_limit FROM users WHERE id=?";
const [rows]=await pool.execute(sql,[id]);
return rows[0];
}catch(error){
console.error("error executing select query: ", error.message);
throw error;
}
}

async function loginUser(email, password)
{
    try{
        const sql="SELECT id, firstname, lastname, email, password, calories_limit, protein_limit, carbs_limit, fat_limit, sugar_limit FROM users WHERE email=?";
        const [rows]= await pool.execute(sql,[email]);
        if(rows.length===0)
        {
            return null;
        }
const user=rows[0];
        const passwordCheck=await bcrypt.compare(password, user.password);

        if(!passwordCheck)
        {
            return null;
        }
        const { password: hash, ...safeUser } =user;
        return safeUser;
    }catch(error)
    {
        console.error("Error Validating Login Email or Password is incorrect!", error.message);
        throw error;
    }
}

async function setUserLimits(id, calories_limit, protein_limit, carbs_limit, fat_limit, sugar_limit)
{
    try{const sql="UPDATE users SET calories_limit=?, protein_limit=?, carbs_limit=?, fat_limit=?, sugar_limit=? WHERE id=?"
    const values=[calories_limit,protein_limit,carbs_limit,fat_limit, sugar_limit, id]
    const [result]=await pool.execute(sql,values)
    return result.affectedRows;
}catch(error){
console.error("Error updating limits", error.message)
throw error;
}
}

module.exports={ insertUser, getUserById, loginUser, setUserLimits } ;