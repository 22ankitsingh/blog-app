const userAuthor= require('../models/userAuthorModel');

async function createUserOrAuthor(req, res) {
    // Logic to create a user or author

    const newUserAuthor = req.body;
    //find user by emailid
    const userInDb= await userAuthor.findOne({email: newUserAuthor.email});
    
    if(userInDb !== null){
        if(newUserAuthor.role === userInDb.role){
            res.status(200).send({message: newUserAuthor.role, payload: userInDb});
        }
        else{
            res.status(200).send({message: "Invalid role"});
        }
    }
    else{
        let newUser= new userAuthor(newUserAuthor);
        let newUserOrAuthor=await newUser.save();
        res.status(201).send({message: "New "+ newUserOrAuthor.role + " created", payload: newUserOrAuthor});
    }

    
}

module.exports = createUserOrAuthor;

