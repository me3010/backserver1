const express=require("express")
const router= express.Router()
//message
// router.get("/",(req,res)=>{
//     res.status(200).send("welcome lolo")
// })

//page
const path= require("path")
const x= path.join(__dirname,"../views/index.html")
router.get("/",(req,res)=>{
    res.status(200).sendFile(x )
})
module.exports= router