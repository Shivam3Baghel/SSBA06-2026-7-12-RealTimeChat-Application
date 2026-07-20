import express from "express";
const router=express.Router();
//import controllers
import {
    getMessages,sendMessage
} from "../controller/messageController.js";
//create routes
router.get("/",getMessages);
router.post("/",sendMessage);
export default router;