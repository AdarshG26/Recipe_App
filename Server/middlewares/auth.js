const User = require('../models/User.js')
const jwt = require('jsonwebtoken')

const AuthMiddleWare = async(req,res,next)=> {
    try {
        const token = req.header("Auth")
        if(!token) return res.json({messsage: "Token not found"});

        const decode = jwt.verify(token, "!@#$%123")
        //console.log(decode);
        const id = decode.userId;

        const user = await User.findById(id)
        if(!user) return res.json({messsage: "User not found"});

        req.globalUser = user

        next();
    } catch (err) {
        console.log(err);
        res.json({error: err.message})
    }
}

module.exports = AuthMiddleWare