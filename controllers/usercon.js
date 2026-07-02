const User = require("../Models/user")

const getall = async (req, res) => {
    try {
        const user = await User.find( ).select("-password").lean()
        if(!user.length)

            {        res.status(404).send("no users here")
}

        res.status(200).send(user)
    } catch (e) {
        res.status(400).send(e)
    }
}

module.exports = {
    getall
}