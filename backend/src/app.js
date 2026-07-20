import express from "express";
import cors from "cors";


const app = express();

app.use(cors());
app.use(express.json());

app.get("/",(req,res)=>{
    res.json({
        success:true,
        message:"backend is running"
    });
});

export default app;
import messageRoutes from "./routes/messageRoutes.js";
app.use("/api/messages",messageRoutes);