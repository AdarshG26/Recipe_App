const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const User = require('../models/User.js')


const register = async(req, res)=> {
    try {
        const {name, email, password} = req.body;
        
        const alreadyRegistered = await User.findOne({email})
        if(alreadyRegistered) return res.json({message: "User already registered"})

        const hashedPassword = await bcrypt.hash(password, 10)
            
        const user = await User.create({ name, email, password: hashedPassword })

        res.json({message: "User registered successfully", user})
        
    } catch (err) {
        console.log(err);
        res.json({error: err.message})
    }
}

const login = async(req, res)=> {
    try {
        const {email, password} = req.body;

        const user = await User.findOne({email})
        if(!user) return res.json({message: "Email does not exist"})

        const checkPassword = await bcrypt.compare(password, user.password)
        if(!checkPassword) return res.json({message: "Invalid password"})

        const token = jwt.sign({userId: user._id}, "!@#$%123")

        res.json({message: `Login successfull, Welcome ${user.name}`, user, token})

    } catch (err) {
        console.log(err);
        res.json({error: err.message})
    }
}

const profile = async(req, res)=> {
    try {
        res.json({user: req.globalUser})
    } catch (err) {
        console.log(err);
        res.json({error: err.message})
    }
}

module.exports = { register, login, profile }
