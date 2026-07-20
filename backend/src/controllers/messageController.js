import Message from "../models/Message.js";
export const getMessages=async(req,res)=>{
    try{
        const messages=await Message.find().sort({
            createdAt:1
        });
        res.status(200).json(messages);//200 means everything worked
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};
export const sendMessages=async(req,res)=>{
    try{
        const {username,text}=req.body;
        if(!username||!text){
            return res.status(400).json({
                message:"Username and message required"
            });
        }
        const newMessage=await Message.create({
            username,
            text
        });
        res.status(201).json(newMessage);
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};