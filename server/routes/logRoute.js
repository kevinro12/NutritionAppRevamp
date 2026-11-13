const logController=require("../controllers/logController");
const express=require("express");
const router=express.Router();

router.post("/", logController.insertLog);
router.get("/", logController.getLog);
module.exports=router;