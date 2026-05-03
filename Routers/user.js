const  express= require('express')
const User=require("../Models/user")
const router=express.Router()
 const auth= require("../middleware/auth")
//  store data 
router.post("/register" , async(req,res)=>{
    try{
const user= new User( req.body)
await user.save()

const token = await  user.generatetokens()
 res.status(201).send({ user,token})
    }
    catch (e){
console.log(e)
res.status(400).send(e.message)

    }
})
// read all data 
router.get("/register",auth, async(req,res)=>{
    try{
 
const users = await  User.find({ })
 res.status(200).send( users)
    }
    catch (e){
console.log(e)
res.status(400).send(e.message)

    }
})
// read by id
router.get("/register/:id",auth, async(req,res)=>{
    try{
 
const user  = await  User.findById( req.params.id)
if(!user)
{
   return res.status(400).send("user not found")
  
}
 res.status(200).send( user )
    }
    catch (e){
console.log(e)
res.status(400).send(e.message)

    }
})

// update data
router.patch("/register/:id",auth, async(req,res)=>{
    try{
 const update=["username","password","email","age","city"]
const user  = await  User.findById( req.params.id)
if(!user)
{
  return  res.status(400).send("user not found")
  
}
update.forEach(e=>   {  if (req.body[e] !== undefined) {
user[e]=req.body[e]}})
await user.save()
 res.status(201).send( user )
    }
    catch (e){
console.log(e)
res.status(400).send(e.message)

    }
})
//  delete by id
router.delete("/register/:id", auth, async (req, res) => {
    try {

        const user = await User.findById(req.params.id)

        if (!user) {
            return res.status(404).send("user not found")
        }

        if (req.user._id.toString() !== req.params.id) {
            return res.status(403).send("not allowed")
        }

        await User.findByIdAndDelete(req.params.id)

        res.status(200).send("deleted successfully")

    } catch (e) {
        console.log(e)
        res.status(400).send(e.message)
    }
})
//  login
router.post("/login" , async(req,res)=>{
    try{
 const user  = await  User.findByCredentials ( req.body.email,req.body.password)
 const token= await user.generatetokens()
 res.status(200).send(  {user:user,tokens:token})
    }
    catch (e){
console.log(e)
res.status(400).send(e.message)

    }
})

//  logout token
router.delete("/logout",auth, async(req,res)=>{
    try{
  req.user.tokens= req.user.tokens.filter(e=> e!== req.token)
   await req.user.save()
 res.status(200).send( "logout successfully")
    }
    catch (e){
console.log(e)
res.status(400).send(e.message)

    }
})


//  logout all  tokens
router.delete("/logoutall",auth, async(req,res)=>{
    try{
  req.user.tokens=  []
   await req.user.save()
 res.status(200).send( "logout all successfully")
    }
    catch (e){
console.log(e)
res.status(400).send(e.message)

    }
})

module.exports=router