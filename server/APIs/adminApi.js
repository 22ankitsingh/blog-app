const exp= require('express');
const adminApp= exp.Router();

adminApp.get('/',(req,res)=>{
    res.send({message: "Admin API"});
});

module.exports= adminApp;