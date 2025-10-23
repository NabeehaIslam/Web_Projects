const mongoose=require("mongoose")

const schema=mongoose.Schema({
    name:String,
    phone:String
})

const Contact=mongoose.model("contacts",schema)

module.exports=Contact