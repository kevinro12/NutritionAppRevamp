const userController=require("../controllers/userController");
const express=require("express");
const router=express.Router();

router.post("/", userController.insertUser);
router.get("/:id", userController.getUser);
router.post("/login", userController.loginUser);
router.put("/:id/limits", userController.updateLimits);
module.exports=router;