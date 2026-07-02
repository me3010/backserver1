// npm i express mongoose jsonwebtoken  bcrypt  dotenv  cors  cookie-parser nodemon
 //dotenv private data
// cors بيحمى سيرفر بتاعى  عن طريق انى بسمحله بدومين معين  خاصه بالقرونت تقذر تتاكسس لى
// cookie-parser cookie-parser لا يعرف من هو المستخدم، وإنما يقرأ الـ Token من الـ Cookie، وأنت تستخدم هذا الـ Token للتعرف على المستخدم.
//  Development → يستخدم 5000.
// ✅ Production → يستخدم process.env.PORT.
// http هو بروتوكول Stateless، أي لا يحتفظ بأي معلومات بين الطلبات.
require("dotenv" ).config()
 const express= require("express")
 const app= express()
 const dbcon= require('./config/dbcon')
const   mongoose   = require("mongoose")
const path= require("path")
const cors= require("cors")
const cookieParser= require("cookie-parser")
const corsoption= require("./config/corsoptio")
 const port= process.env.PORT||5000
 
 dbcon()

app.use(cors(corsoption))
app.use(cookieParser())
app.use(express.json())
app.use("/",express.static(path.join(__dirname,"./public")))
app.use("/",require("./router/root"))
app.use("/auth",require("./router/authroute"))
app.use("/users",require("./router/userrou"))






app.use( (req,res)=>{
    res.status(404)
    if(req.accepts("html"))
        res.sendFile(path.join( __dirname,"./views/404.html"))
    else if(req.accepts("json"))
    res.send({ message :"error no found 404"})
    else
        res.type("txt").send("404 page")
})
 mongoose.connection.once("open",()=>{console.log("connected to mongodb");
 app.listen(port,()=>console.log(`server listenning to port ${port}`))

 })
  
 mongoose.connection.on("error",(e)=>console.log(e))