const mongoose=require('mongoose')
const gameSchema=mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    start:{
        type:Number,
        min:1,
        max:99
    },
    end:{
        type:Number,
        min:100,
        max:150
    }
}
)
module.exports=mongoose.model("Game",gameSchema)
