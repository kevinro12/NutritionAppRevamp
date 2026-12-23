const foodServiceController=require("../controllers/foodController");
const express=require("express");
const router=express.Router();
const auth=require("../middleware/auth");

router.use(auth);
router.get("/search", foodServiceController.searchFood);

module.exports=router;