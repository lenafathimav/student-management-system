import express, { type Application } from "express";
import * as dotenv from "dotenv";
import mongoose from "mongoose";
import studentRouters from "./routes";
import * as path from "path";



dotenv.config()

const app: Application = express();

const PORT = process.env.PORT || 5000;

mongoose
.connect(process.env.MONGODB_URL as string)
.then(()=>console.log("Connected to Mongodb"))
.catch((error)=>console.error("MongoDB connection failed:",error))



app.set("view engine","ejs");
app.set("views",path.join(__dirname,"../src/views"));
app.use(express.static(path.join(__dirname,"../public")));

app.use(express.urlencoded({extended:true}))
app.use(express.json())


app.use("/",studentRouters)
app.listen(PORT,()=>{

     console.log(`Server is running http://localhost:${PORT}`)
})





