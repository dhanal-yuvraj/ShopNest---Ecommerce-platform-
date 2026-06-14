const User = require('../models/User');


const registerUser = async (req, res ) => { 
    const {name, email, password} = req.body;
    try{
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message:'The user is already exist'});
        }
        const newUser = new User({name, email, password});
        await newUser.save();
        res.status(201).json({message:'new user registered sucessfully'});
    }catch(err){
        res.status(500).json({message:'Server error...'})
    }
 }
