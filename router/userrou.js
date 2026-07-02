const express= require("express")
const router= express.Router()
const usercontroler= require("../controllers/usercon")
const verifyjwt=require("../middleware/verfjw")
router.use(verifyjwt)
router.get("/" , usercontroler.getall) 
 





module.exports=router