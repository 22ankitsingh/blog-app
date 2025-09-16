const exp= require('express');
const authorApp= exp.Router();
const expressAsyncHandler= require('express-async-handler');
const createUserOrAuthor= require('./createUserOrAuthor');
const Article = require('../models/articleModel');
const {requireAuth}= require('@clerk/express')
require('dotenv').config()



// Create new author
authorApp.post('/author', expressAsyncHandler(createUserOrAuthor))

// create new article

authorApp.post('/article', expressAsyncHandler(async(req,res)=>{

    //get new artile object
    const newArticleObj= req.body;
    const newArticle= new Article(newArticleObj);
    const articleObj= await newArticle.save();
    res.status(201).send({message: "New article published", payload: articleObj});


}))

// Read all articles

authorApp.get('/articles', requireAuth({signInUrl:"unauthorized"}) , expressAsyncHandler(async(req, res)=>{
    // read all articles from database
    const listOfArticles= await Article.find({isArticleActive: true});
    res.status(200).send({message: "articles", payload: listOfArticles});
}))

authorApp.get('/unauthorized', (req, res)=>{
    res.send({message: "Unauthorized request.."})
})


// Modify the article by articleId

authorApp.put('/article/:articleId',  requireAuth({signInUrl:"unauthorized"}) , expressAsyncHandler(async(req, res)=>{

    // get articleId from url
    const modifiedArticle= req.body;
    const dbRes= await Article.findByIdAndUpdate(modifiedArticle._id, {...modifiedArticle}, {returnOriginal:false})
    res.status(200).send({message: "Article modified", payload: dbRes});
}))


// DELETE (soft delete) the article by articleId

authorApp.put('/articles/:articleId', expressAsyncHandler(async(req, res)=>{

    // get articleId from url
    const modifiedArticle= req.body;
    const latestArticle= await Article.findByIdAndUpdate(modifiedArticle._id, 
        {...modifiedArticle}, 
        {returnOriginal:false})
    res.status(200).send({message: "article deleted or restored", payload: latestArticle});
}))



module.exports= authorApp;