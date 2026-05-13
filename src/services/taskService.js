const task=require("../models/Task.js");

//post data
const createTask=async(data)=>{
    return await task.create(data);
};

//fetch data
const getTask=async(filter,skip,limit)=>{
    return await task.find(filter)
    .skip(skip)
    .limit(limit);
};

//get targeted task
const getTaskById=async(id)=>{
    return await task.findById(id);
};

//update data
const updateTask=async(id,data)=>{
    return await task.findByIdAndUpdate(id,data,{
        new:true,
        runValidators:true
    });
};

//delete data
const deleteTask=async(id)=>{
    return await task.findByIdAndDelete(id);
}
module.exports={createTask,getTask,getTaskById,updateTask,deleteTask};
