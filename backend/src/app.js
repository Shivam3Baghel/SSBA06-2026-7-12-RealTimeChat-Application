import express from "express";
import cors from "cors";


const app = express();

app.use(cors());
app.use(express.json());
dotenv.config();

app.get("/",(req,res)=>{
    res.json({
        success:true,
        message:"backend is running"
    });
});

export default app;