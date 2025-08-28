import express from 'express'
import mongoose from 'mongoose'
import router from './routes/rickRoutes.js'
import dotenv from "dotenv";

dotenv.config();
const app = express()
app.use(express.json())
const port = 3000

app.use('/', router)

app.listen(port, ()=>{
    mongoose.connect(process.env.MONGO_URI)
        .then(() => console.log('Connected!'));
    console.log('App running')
});