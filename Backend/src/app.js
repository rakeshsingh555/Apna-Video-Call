import express from "express";
import {createServer} from "node:http";
import mongoose from "mongoose";
import cors from "cors";
import { connectToSocket } from "./controllers/socketManager.js";
import userRoutes from "./routes/user.route.js"



const app = express();
const server = createServer(app);
const io = connectToSocket(server);

app.set("port",(process.env.PORT || 8000));
app.use(cors());
app.use(express.json({limit:"40kb"})); 
app.use(express.urlencoded({limit:"40kb",extended:true}));

app.use("/api/v1/users",userRoutes);

 async function start(){
    const connectionDb = await mongoose.connect("mongodb+srv://rakeshsingh8869953963_db_user:O099zNn8pO0cvGgz@cluster0.511ywdz.mongodb.net/") ;
    console.log(`MONGO Connected DB Host: ${connectionDb.connection.host}`)
     server.listen(8000,()=>{
        console.log("Listing on port 8000");
     })
}
start();