const mongoose=require("mongoose");
const mongoConnect=async()=>{
    try{
        //await mongoose.connect("mongodb://localhost:27017/TaskManager");//for local machine
        await mongoose.connect(process.env.MONGO_URI);
        console.log("mongodb is connected");
    }catch(err){
        console.error(err.message);
        process.exit(1);
    }
};
module.exports=mongoConnect;