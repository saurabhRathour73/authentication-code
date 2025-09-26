const mongoose= require('mongoose');


function connectedToDB(){
    mongoose.connect(process.env.MONGOODB_URL)
    .then(()=>{
        console.log('connected to DB');
        
    })
    .catch((err)=>{
        console.log('error to your server' + err);
        
    })
}

module.exports=connectedToDB;