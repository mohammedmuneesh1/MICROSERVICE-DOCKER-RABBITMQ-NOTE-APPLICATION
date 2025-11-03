
const express = require('express');
const mongoose = require('mongoose');
const TaskModel = require('./schema/task.schema');
const amqb = require('amqplib'); 
const app = express();
const port = 3002;

app.use(express.json());

mongoose
// .connect('mongodb://localhost:27017/users') // replacing localhost with Service name = mongo ✅ (check the docker-compose.yml file)
.connect('mongodb://mongo:27017/tasks') //Service name = mongo ✅ (check the docker-compose.yml file)
.then(()=>{
    console.log('connected to database')
}).catch((err)=>{
    console.log('Error while connecting mongodb error: ',err instanceof Error ? err.message : err);
});



//--------------- RABBIT MQ CODE START -----------------------------------------

//⚠️⚠️ RABBITMQ CONNECTION AND RABBIT MQ CHANNEL ⚠️⚠️
let channel,connection; 
//what is channel, connection ? this are golobal variable to save rabbit mq connection and channel 
// need a function, this function helps to connect to rabbit mq with retry logic also built in
//retry means if there's connecion failure, ther'es a a number of time it can try 

async function connectRabbitMQWithRetry(retries=5,delay=3000){
    while (retries > 0) {
        try {
            // connection = await amqb.connect('amqp://guest:guest@rabbitmq:5672');
            connection = await amqb.connect('amqp://rabbitmq');
            //amqp://rabbitmq ? why rabbitmq? because this will be host name ?
            //  it going to run on docker container we gonna add it as service 
            //connect helps us to get connected to rabbit mq
            channel = await connection.createChannel();
            // we are going to create connection 
            //  and then we are going to create channel
            //and task created queue exist, if it doens't exist then asserQueue will create it  
            await channel.assertQueue('task_created');
            return;
        } catch (error) {
            console.error('Error while connecting rabbit mq error: ',error instanceof Error ? error.message : error);
            retries--;
            console.error(`Retries left: ${retries}`);
            await new Promise(resolve => setTimeout(resolve, delay));
            // because it has to be tried out after delay 
            //This line means: “Wait for delay milliseconds before trying again.”
        //     The function “pauses” for delay milliseconds.
        //    Then resolve() runs, and the loop continues to the next retry.
        //ABOUT PROMISE 
        // new Promise(...) creates a promise — something that will be fulfilled later.
        // Inside, you pass a function that receives one argument: resolve.
        // You call resolve() (with or without a value) when you want to finish that promise.
        }
}
}

//--------------- RABBIT MQ CODE END -----------------------------------------


//--------------------- TASK CREATION OCCURING -----------------------------------------
app.post('/tasks',async(req,res)=>{
    const {title, description,userId} = req.body;
    if(!title || !userId){
        return res.status(201).json({
            response:'title and userId is required'
        });
    }

    try {
        const task = await TaskModel.create({
            title,
            description,
            userId
        });
        const message = {taskId:task._id,userId,title}
        if(!channel){//if channel not exist
            return res.status(200).json({
                success:false,
                response:'RabbitMQ not connected'
            });
            
            
        } 
        channel.sendToQueue('task_created',Buffer.from(JSON.stringify(message)))

   
        res.status(201).json({
            response:'task created successfully',
            data:task
        });
    } catch (error) {
        console.log('Error while creating task error: ',error instanceof Error ? error.message : error);
        res.status(500).json({
            response:'Error while creating task',
            error,
        })
    }
});



//---------------------  ALL TASK GETTING -----------------------------------------
app.get('/tasks',async (req,res)=>{
      const user = await TaskModel.find({});
    res.status(200).json({
        response:'all tasks',
        data:user
    })
});



app.listen(port,()=>{
    console.log(`task server is running on port ${port}`);
    connectRabbitMQWithRetry();
});


