const User = require("../Models/user")
 const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const { decode } = require("punycode")

const register = async (req, res) => {
    const { firstname, lastname, password, email } = req.body

    if (!firstname || !lastname || !password || !email) {
        return res.status(400).send({ message: "All fields are required" })
    }

    const founduser = await User.findOne({ email }).exec()

    if (founduser) {
        return res.status(409).send({ message: "User already exists" })
    }

    const hashpassword = await bcrypt.hash(password, 8)

    const user = new User({
        firstname,
        lastname,
        password: hashpassword,
        email
    })

    const accesstoken = jwt.sign(
        {
            userinfo: {
                id: user._id.toString()
            }
        },
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: 1 }
    )

    const refreshtoken = jwt.sign(
        {
            userinfo: {
                id: user._id.toString()
            }
        },
        process.env.REFRESH_TOKEN_SECRET,
        { expiresIn: "7d" }
    )

    // Store refresh token in HttpOnly Cookie
    res.cookie("jwt", refreshtoken, {
        httpOnly: true, // لا يمكن الوصول إليها من JavaScript
        secure: process.env.NODE_ENV === "production", // HTTPS فقط في الإنتاج
        sameSite: "None", // يسمح بإرسال الـ Cookie في الطلبات Cross-Origin
        maxAge: 1000 * 60 * 60 * 24 * 7 // 7 أيام
    })

    await user.save()

    res.status(201).send({
        accesstoken,
        user
    })
}

const login = async (req, res) => {
    const {  password, email } = req.body

    if (  !password || !email) {
        return res.status(400).send({ message: "All fields are required" })
    }

    const founduser = await User.findOne({ email }).exec()

    if (!founduser) {
        return res.status(409).send({ message: "no found User  " })
    }

    const  Matchpassword = await bcrypt.compare(password, founduser.password)
 if (!Matchpassword) {
        return res.status(409).send({ message: "wrong pass" })
    }
    
    const accesstoken = jwt.sign(
        {
            userinfo: {
                id: founduser._id.toString()
            }
        },
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: 1 }
    )

    const refreshtoken = jwt.sign(
        {
            userinfo: {
                id: founduser._id.toString()
            }
        },
        process.env.REFRESH_TOKEN_SECRET,
        { expiresIn: "7d" }
    )

    // Store refresh token in HttpOnly Cookie
    res.cookie("jwt", refreshtoken, {
        httpOnly: true, // لا يمكن الوصول إليها من JavaScript
        secure: process.env.NODE_ENV === "production", // HTTPS فقط في الإنتاج
        sameSite: "None", // يسمح بإرسال الـ Cookie في الطلبات Cross-Origin
        maxAge: 1000 * 60 * 60 * 24 * 7 // 7 أيام
    })

  
    res.status(201).send({
        accesstoken,
        founduser 
    })
}
const refreash=(req,res)=>{
    const cookies=  req.cookies
    if(!cookies?.jwt)
        {
        return res.status(401).send({ message: "unautherized" })
    }
    const refreshtoken= cookies.jwt
    jwt.verify(refreshtoken,process.env.REFRESH_TOKEN_SECRET,async(error,decoded)=>{
        if(error)
               {
        return res.status(403).send({ message: "forbidden" })
    }
   const x= decoded.userinfo.id
   const founduser= await User.findById(x).exec()
   if(!founduser) {
        return res.status(401).send({ message: "unautherized" })
    }
      
    const accesstoken = jwt.sign(
        {
            userinfo: {
                id: founduser._id.toString()
            }
        },
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: "15m" }
    )
        res.send(accesstoken) 

    })
 }


 const logout=(req,res)=>{
    const cookies= req.cookies
    if(!cookies?.jwt) {
     return   res.status(204).end()//no content
    }
    res.clearCookie("jwt",{
        httpOnly:true,
        secure:true,
        sameSite:"None"
    })
    res.send("logout successfully")    
 }
module.exports = {
    register,login,refreash,logout
}