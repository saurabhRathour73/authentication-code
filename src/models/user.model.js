const mongoose = require('mongoose');

const userSchema= mongoose.Schema({
    username:String,
    userpassword:String
})


const userModule =mongoose.model("user", userSchema);

module.exports=userModule;