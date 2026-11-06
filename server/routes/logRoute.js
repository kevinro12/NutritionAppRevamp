const logController=require("../controllers/logController");
const express=require("express");
const router=express.Router();

router.post("/", logController.insertLog);

module.exports=router;