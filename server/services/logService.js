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

module.exports={ insertLog };