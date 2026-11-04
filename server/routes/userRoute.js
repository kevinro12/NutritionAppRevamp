const userController=require("../controllers/userController");
const express=require("express");
const router=express.Router();

router.post("/", userController.insertUser);
router.get("/:id", userController.getUser);

module.exports=router;