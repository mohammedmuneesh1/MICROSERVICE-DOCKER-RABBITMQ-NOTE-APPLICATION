const amqb = require('amqplib');


async function start(){
        try {
            //⚠️⚠️⚠️⚠️----------FOR THEORY NOT REFER THE TASK SERVICE FIRST ABOUT RABBIT MQ ----------------------⚠️⚠️⚠️⚠️ 
            connection = await amqb.connect('amqp://rabbitmq'); // FIRST CREATE CONNECTION ""RABITMQ" FROM DOCKER-COMPOSE
            channel = await connection.createChannel();  // SECOND THEN CREATE CHANNEL 
            await channel.assertQueue('task_created');  // IF QUEUE DOESNT EXIST, THEN WILLB E CREATED, WE EXIST THEN DO NOTHING JUST LISTEN TO IT
         // Limit to 1 unacknowledged message at a time
         await channel.prefetch(1); //CHECK ABOUT PREFETCH ON BOTTOM DOCUMENTATION
         
         
            console.log('Notification Service is listening to messages')
            channel.consume('task_created',(msg)=>{
            //FIRST WE CONVERT BINARY DATA TO JAVASCRIPT OBJECT , THEN WE PRINT SAMPLE DATA, THEN WE ACKNOWLEDGE IT 
                const taskData = JSON.parse(msg.content.toString());
                console.log("Notification New Task:",taskData.title,taskData.title);
                //⚠️⚠️⚠️⚠️ HERE WE USE THE EMAIL OR NOTIFICATION SERIVE, EMAIL SERVICE KIND OF ⚠️⚠️⚠️⚠️

               channel.ack(msg);  //acknowleging the channel we recieved the data
         // You are telling RabbitMQ:
        // ✅ “Hey, I successfully received and processed this message. You can safely remove it from the queue.”
            });
           
        } catch (error) {
            console.error('Error while connecting rabbit mq error: ',error instanceof Error ? error.message : error);
            
        }
}
start();
//MESSAGE BEING STORED ON RABBIT MQ UNTIL NOTIFICATION SERVICES IS DOWN, AND THEN CONSIDER IT DONW, THEN WE WILL START CONSUMING MESSAGES 
//RabbitMQ sends messages to consumers one by one, not as an array.
// So if you have 5 messages in the queue, RabbitMQ will send them like this:

//⚠️⚠️⚠️ Yes — when you’re using RabbitMQ + Nodemailer (email sending), 
// using channel.prefetch(1) is strongly recommended ✅ ⚠️⚠️⚠️

// If you don’t set prefetch(1):
// RabbitMQ floods your consumer with messages as fast as possible
// Nodemailer will try sending all at once
// If one fails midway, RabbitMQ still considers it “in-flight”
// This can cause:
// Failed messages not retried properly
// Server load spikes
// Emails sent out of order (if order matters)

// ✅ Solution: Use channel.prefetch(1)
// This makes RabbitMQ deliver one message at a time per consumer.
// It will wait for your channel.ack(msg) before sending the next.
// Perfect for:
// Email notifications
// SMS notifications
// Anything external and slow (API calls, file uploads, etc.)






// Order	Delivered to Consumer
// 1️⃣	Message #1
// 2️⃣	Message #2
// 3️⃣	Message #3
// 4️⃣	Message #4
// 5️⃣	Message #5
// RabbitMQ internally keeps a queue buffer.
// It delivers one message at a time to the consumer.
// After your consumer acknowledges (channel.ack(msg)), RabbitMQ sends the next one (depending on

// By default, RabbitMQ may send multiple messages to your consumer at once (in parallel), but each is still a single message, not a batch array.
// You can control this behavior using channel.prefetch(n):
// channel.prefetch(1); // process one message at a time


// 1)Message is in the queue
//     - A producer publishes a message to a queue (e.g. "task_created").
// 2) Consumer receives it
//     - RabbitMQ delivers the message to a consumer (your Node.js service).
//     - But it’s not deleted yet — it’s in a “unacknowledged” state.
// 3) Your app processes it
//     - You run your logic (for example: send an email, save to DB, etc.).
// 4)  You call channel.ack(msg)
//       -You explicitly tell RabbitMQ:
//       - “I’m done with this message.”
// 5) RabbitMQ removes it from the queue
//     - ✅ The message is deleted permanently from the queue.
//     - RabbitMQ frees it from memory/disk.


// 💥 What If You Don’t ack?
// If you forget to acknowledge the message (or your service crashes before ack):
// RabbitMQ keeps the message as unacknowledged.
// Once your consumer connection is closed or crashes,
// RabbitMQ will requeue that message for another consumer.
// So:
// No message is lost.
// RabbitMQ ensures at-least-once delivery reliability.


// | Method                           | What It Does                                             |
// | -------------------------------- | -------------------------------------------------------- |
// | `channel.ack(msg)`               | Acknowledge (delete) one message.                        |
// | `channel.nack(msg)`              | Negative acknowledge — requeue or discard.               |
// | `channel.nack(msg, false, true)` | Requeue the message (so another consumer can retry).     |
// | `channel.reject(msg, false)`     | Reject and discard.                                      |
// | `channel.ackAll()`               | Acknowledge all unacknowledged messages on that channel. |


// RabbitMQ queues are FIFO message brokers, not databases.
// So, once you publish a message into a queue (like task_created), you can’t just “delete message #3” from it.

// But you can remove:

// All messages in the queue, or
// The entire queue itself

// async function purgeQueue() {
//   const connection = await amqp.connect('amqp://admin:strongpassword123@rabbitmq');
//   const channel = await connection.createChannel();

//   await channel.assertQueue('task_created');
//   await channel.purgeQueue('task_created');  // <-- removes all messages

//   console.log('Queue task_created purged!');
//   await channel.close();
//   await connection.close();
// }

// purgeQueue().catch(console.error);


//⚠️ ACKNOWLEDGMENT MEANS THIS MESSAGE AS PROCESSED, AND IT WILL DELETED 