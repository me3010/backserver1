// npm i mongodb express mongoose  validator  bcryptjs jsonwebtoken
// npm install -g nodemon

const express= require  ("express")
const app= express()
const port= process.env.PORT||3000

require("./db/mongoose")
app.use(express.json())
const userrouter= require("./Routers/user")
app.use(userrouter)
app.listen(port,()=>console.log(`server is listing in port ${port}`))