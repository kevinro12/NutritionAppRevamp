const connectTest=require("../controllers/testController");
const express=require("express");
const router=express.Router();

router.get("/", connectTest.connectionTest);

module.exports=router;