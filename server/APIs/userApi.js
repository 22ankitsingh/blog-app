const exp= require('express');
const userApp= exp.Router();
const UserAuthor= require('../models/userAuthorModel');
const expressAsyncHandler= require('express-async-handler');
const createUserOrAuthor= require('./createUserOrAuthor');
const Article= require('../models/articleModel'); 



// Creating new user
userApp.post('/user', expressAsyncHandler(createUserOrAuthor))


// Add comments

userApp.put('/comment/:articleId', expressAsyncHandler(async(req,res)=>{
    const commentObj= req.body;
    //add commentObj to comments array of article
    const articleWithComments=await Article.findOneAndUpdate(
        {articleId:req.params.articleId}, 
        {$push: {comments: commentObj}},
        {returnOriginal: false} // to get updated document
    );

    res.send({message: "Comment added", articleWithComments});

}));

module.exports= userApp;