const jwt=require("jsonwebtoken");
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
        if(Number(id)!==req.user.id)
        {
            return res.status(403).json({error: "You can only view your own profile"});
        }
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
    jwt.sign({id: login.id}, process.env.JWT_SECRET, {expiresIn: '1d'}, (err, token)=>{
        res.json({ ...login, token });
        if(err) {
            console.log(err);
            return res.status(500).json({error: "Could not generate token"});
        }
    });
    } catch(error)
    {
        console.log(error);
       return res.status(500).json({error: "could not Login user"});
    }
}

async function updateLimits(req, res) {
    try {
        const id = req.params.id
        if(Number(id) !== req.user.id) {
            return res.status(403).json({ error: "You can only update your own limits" })
        }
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