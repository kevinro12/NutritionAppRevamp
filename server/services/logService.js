const pool=require("../config/db");


async function insertLog(user_id, food_name,meal_type,calories, protein, carbs, fat, sugar, log_date){
try{
const sql ="INSERT INTO food_log (user_id, food_name,meal_type,calories, protein, carbs, fat, sugar, log_date) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";

const values=[user_id, food_name,meal_type,calories ?? null, protein ?? null, carbs?? null, fat?? null, sugar?? null, log_date];
const [result]=await pool.execute(sql,values);
console.log("Query inserted succesfully");
if (result.affectedRows === 0) throw new Error("Insert failed");
return result.insertId;

}catch(error){
    console.error("error executing insert query:", error.message);
    throw error;
}
}

async function getLogByDate(user_id, log_date)
{
    try{
        const sql="SELECT log_id, food_name, meal_type, calories, protein, carbs, fat, sugar FROM food_log WHERE log_date=? AND user_id=?";
        const [rows]= await pool.execute(sql,[log_date, user_id]);
        return rows;
    }catch(error){
        console.error("Failed to execute query!: ", error.message);
        throw error;
    }
}
module.exports={ insertLog, getLogByDate };