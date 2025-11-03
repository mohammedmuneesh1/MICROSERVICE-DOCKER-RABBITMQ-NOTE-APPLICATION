const mongoose = require('mongoose');


const TaskSchema = new mongoose.Schema({
    title:String,
    description:String,
    userId:String,
     //in microservice we use String,
     //  because both has separate database no place for population
},{
    timestamps:true
});

const TaskModel = mongoose.model('Task',TaskSchema);
module.exports = TaskModel;