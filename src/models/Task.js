const mongoose=require("mongoose");
const taskSchema=new mongoose.Schema(
    {
        title:{
            type:String,
            required:true,
            trim:true
        },
        description:{
            type:String,
            default:""
        },
        status:{
            type:String,
            enum:["pending","in-progress","completed"],
            default:"pending"
        },
        priority:{
            type:String,
            enum:["low","medium","high"],
            default:"medium"
        },
    },
    {
        timestamp:true,
    }
);
const task=mongoose.model("Task",taskSchema);
module.exports=task;