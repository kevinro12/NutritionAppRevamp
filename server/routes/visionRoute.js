const visionController=require("../controllers/visionController");
const express=require("express");
const router=express.Router();
const auth=require("../middleware/auth");

router.use(auth);
router.post("/analyze", visionController.analyzeImage);

module.exports=router;