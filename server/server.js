const express= require('express');
const app= express();
require('dotenv').config();
const mongoose= require('mongoose');
const userApp= require('./APIs/userApi');
const authorApp= require('./APIs/authorApi');
const adminApp= require('./APIs/adminApi');
const cors= require('cors');
app.use(cors())

const port= process.env.PORT || 4000; 

//db connection
mongoose.connect(process.env.DBURL)
.then(()=>{
    app.listen(port, ()=> console.log(`Server running on port ${port}`))
    console.log("Connected to MongoDB");
    })
.catch(err=>console.log("Error connecting to MongoDB",err));

app.use(express.json());
// connect APIs

app.use('/admin-api', adminApp);
app.use('/author-api', authorApp);
app.use('/user-api', userApp);

app.use((err, req, res, next)=>{
    console.log("err object in express error handler: ", err)
    
    res.send({message: err.message})
})