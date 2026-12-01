const logController=require("../controllers/logController");
const express=require("express");
const router=express.Router();

router.post("/", logController.insertLog);
router.get("/totals",logController.getDailyTotals);
router.get("/", logController.getLog);
router.delete("/:log_id", logController.deleteLog);

module.exports=router;