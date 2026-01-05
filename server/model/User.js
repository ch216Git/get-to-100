const mongoose=require('mongoose')
const userSchema=mongoose.Schema({

    name:{
        type:String,
        require:true
    }
},{
        timestamps:true
    }

)
module.exports=mongoose.model("User",userSchema)
