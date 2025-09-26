const express = require('express');
const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")
const router = express.Router()

router.post('/register', async (req, res) => {
    const { username, userpassword } = req.body;

    const user = await userModel.create({
        username,
        userpassword
    })

    const token = jwt.sign({
        id: user._id
    }, process.env.JWT_SECRET)
    res.cookie("token", token)
    res.status(201).json({
        message: "user registor successfully",
        user,
    })
})

router.get('/user', async (req, res) => {
    const { token } = req.cookies
    if (!token) {
        return res.status(401).json({
            message: "unauthorized"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const user = await userModel.findOne({
            _id: decoded.id
        })
        res.status(200).json({
            message: "user data fetched successfully",
            user

        })
    }
    catch (err) {
        return res.status(401).json({
            message: "unauthorized - inviled token"
        })
    }


})


router.post("/login", async (req, res) => {
    const { username, userpassword } = req.body;

    const isUserExists = await userModel.findOne({
        username: username
    })

    if (!isUserExists) {
        return res.status(201).json({
            message: "user account not found"
        })
    }
    const isPasswordinvailid = userpassword == isUserExists.userpassword;
    console.log(isPasswordinvailid);

    if (!isPasswordinvailid) {
        return res.status(401).json({
            message: "invailid password"
        })
    }

    res.status(200).json({
        message: "user logdein successfully"
    })



})



module.exports = router