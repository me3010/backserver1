const jwt = require("jsonwebtoken");
const User = require("../Models/user");

const auth = async (req, res, next) => {
    try {
         const authHeader = req.header("Authorization");
        
        if (!authHeader) {
            throw new Error("No Authorization header found");
        }

         const token = authHeader.replace("Bearer ", "");
        
         const verify = jwt.verify(token, "menna30102003");
        
         const user = await User.findOne({ _id: verify._id, "tokens": token });

        if (!user) {
            throw new Error();
        }

         req.user = user;
        req.token = token;
        next();

    }  
      catch (e) {
    console.log("Auth Error Details:", e.message);  
    res.status(401).send({ error: "Please authenticate." });
}
    
};

module.exports = auth;