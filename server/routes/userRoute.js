const userController=require("../controllers/userController");
const express=require("express");
const router=express.Router();

router.post("/", userController.insertUser);

module.exports=router;