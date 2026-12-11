const connection=require("../services/userService");

async function insertUser(req,res)
{
try {
    let {firstname,lastname, email, password}=req.body;
    let rows=await connection.insertUser(firstname,lastname,email,password);
    res.status(201).json({id: rows});
} catch (error) {
    if(error.code==="ER_DUP_ENTRY")
    {
        return res.status(409).json({error: "An account with this email already exists"});
    }
    console.log(error);
    res.status(500).json({error: "Could not create user"});
}
}

async function getUser(req,res){
    try{
        const id=req.params.id;
        const user= await connection.getUserById(id);
        if (!user)
        {
            return res.status(404).json({error: "User not found"});
        }

         res.json(user);
    }catch(error)
{
    console.log(error);
    res.status(500).json({error: "could not fetch user"});
}
}

async function loginUser(req,res)
{
  try{  const email=req.body.email;
    const password=req.body.password;

    if(!email||!password)
    {
        return res.status(400).json({error: "Email and Password Required! "})
    }

    const login=await connection.loginUser(email,password);
    if(login===null)
    {
       return res.status(401).json({error: "Invalid Email or Password"});
    }

    res.json(login);
}
    catch(error)
    {
        console.log(error);
       return res.status(500).json({error: "could not Login user"});
    }
}

async function updateLimits(req, res) {
    try {
        const id = req.params.id
        const { calories_limit, protein_limit, carbs_limit, fat_limit, sugar_limit } = req.body
        const limits = [calories_limit, protein_limit, carbs_limit, fat_limit, sugar_limit]

        const valid = limits.every(v =>
            v !== undefined && v !== null && v !== '' &&
            Number.isFinite(Number(v)) && Number(v) >= 0
        )
        if (!valid) {
            return res.status(400).json({ error: "All five limits are required and must be numbers of 0 or more" })
        }

        const result = await connection.setUserLimits(id, calories_limit, protein_limit, carbs_limit, fat_limit, sugar_limit)
        if (result === 0) {
            return res.status(404).json({ error: "User not found" })
        }
        res.json({ message: "Limits updated successfully" })
    } catch (error) {
        console.log(error)
        res.status(500).json({ error: "Could not update limits" })
    }
}

module.exports = { insertUser, getUser, loginUser, updateLimits }