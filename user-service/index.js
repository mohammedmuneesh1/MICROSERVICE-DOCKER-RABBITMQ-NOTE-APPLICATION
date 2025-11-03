

const express = require('express');
const mongoose = require('mongoose');
const UserModel = require('./schema/userSchema');
const bcrypt = require('bcrypt')
const app = express();
const port = 3001
app.use(express.json());

// const val = process.env.DB_LINK 
// console.log('val',val)
// mongoose.connect(`${val}/micronoteApp-users`).then(()=>{


mongoose
// .connect('mongodb://localhost:27017/users') // replacing localhost with Service name = mongo ✅ (check the docker-compose.yml file)
.connect('mongodb://mongo:27017/users') //Service name = mongo ✅ (check the docker-compose.yml file)
.then(()=>{
    console.log('connected to database')
}).catch((err)=>{
    console.log('Error while connecting mongodb error: ',err instanceof Error ? err.message : err);
});

app.get('/users',async (req,res)=>{
      const user = await UserModel.find({});
    res.json(user);
});


app.post('/users',async(req,res)=>{
    console.log('request reached here');

    const {name,email} = req.body;

    try {
          const hashedPassword = await bcrypt.hash('123456', 10);

        const user = await UserModel.create({
            name,
            email,
            password:hashedPassword
        });

         return res.status(200).json({
            success:true,
            response:'user created successfully',
            data:user,
         });
        
    } catch (error) {
        console.error(error instanceof Error ? error.message : error);
                 return res.status(500).json({
            success:false,
            response:error instanceof Error ? error.message : error,
         })

    }
})




app.listen(port,()=>{
    console.log(`listening on port ${port}`)
})
