const express= require("express")
const router= express.Router()
const authcontroler= require("../controllers/authcont")


router.route("/register" ).post( authcontroler.register)
router.route("/login" ).post( authcontroler.login)
router.route("/refreash" ).get( authcontroler.refreash)
router.route("/logout" ).post( authcontroler.logout)







module.exports=router