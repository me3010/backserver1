const jwt = require("jsonwebtoken")

const verifyjwt = async (req, res, next) => {
    try {
        const authheader = req.headers.authorization

        if (!authheader?.startsWith("Bearer ")) {
            return res.status(401).send({ message: "Not authorized" })
        }

        const token = authheader.split(" ")[1]

        jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, decoded) => {
            if (err) {
                return res.status(403).send({ message: "Forbidden" })
            }

            req.user = decoded.userinfo.id
            next()
        })

    } catch (e) {
        res.status(400).send(e)
    }
}

module.exports = verifyjwt