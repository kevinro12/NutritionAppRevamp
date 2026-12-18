const connection=require("../services/logService");

async function insertLog(req,res)
{
try {
    let {food_name,meal_type,calories, protein, carbs, fat, sugar, log_date}=req.body;
    
    const user_id = req.user.id;
    if(!food_name||!meal_type||!log_date)
    {
        return res.status(400).json({error: "Food name, meal type and log date are required"});
    }

    const allowedList=["breakfast", "lunch", "dinner", "snack"];
    if(!allowedList.includes(meal_type))
    {
        return res.status(400).json({error: "meal_type must be Breakfast, Lunch, Dinner, or Snacks"});
    }

    let rows=await connection.insertLog(user_id, food_name,meal_type,calories, protein, carbs, fat, sugar, log_date);
    res.status(201).json({id: rows});
} catch (error) {
   if(error.code==="ER_NO_REFERENCED_ROW_2")
   {
    return res.status(400).json({error:"User does not exist"});
   }
    console.log(error);
    res.status(500).json({error: "Failed to create log"});
}
}

async function getLog(req,res){
    try{
        const user_id=req.user.id;
        const date=req.query.log_date;
        if(!user_id||!date)
        {
            return res.status(400).json({error: "User_id and date are required"});
        }
        const log= await connection.getLogByDate(user_id,date);

         res.json(log);
         console.log(req.query);
    }catch(error)
{
    console.log(error);
    res.status(500).json({error: "could not fetch logs"});
}
}


async function deleteLog(req,res)
{
    try{
        const id=req.params.log_id;
        const user_id=req.user.id;
        let result= await connection.deleteLog(id, user_id);
        if(result===0)
        {
           return res.status(404).json({error: "log not found"});
        }
        return res.status(200).json({messege:"Log Deleted Succesfully"});

    }catch(error){
console.log(error);
    res.status(500).json({error: "could not delete log"});
    }
}

async function getDailyTotals(req,res)
{
    try{
        const user_id=req.user.id;
        const date=req.query.log_date;

        if(!user_id||!date)
        {
            return res.status(400).json({error: "user_id and log_date are required"});
        }

        const log=await connection.getDailyTotals(user_id, date);

        res.json(log);
        console.log(req.query);

    }catch(error){
    console.log(error);
    res.status(500).json({error: "could not fetch logs"});
    }
}
module.exports={ insertLog, getLog, deleteLog, getDailyTotals};