import express from "express";
import 'dotenv/config' //  to load the data to `process` variable
import authRoutes from "./routes/authRoutes.js"
import serverless  from "serverless-http"
import cors from "cors";
const app = express();


app.use(express.json())// parser to use json
const PORT = process.env.PORT || 4000
app.use(cors({ origin: "http://localhost:3000" }));
app.get("/", (req, res) => {
    
    res.send("Hello world")

})

// app.use('/api/demo',demoRoutes)
app.use('/api/v1',authRoutes)
// default path
app.use('/',(req,res)=>{
    res.send("<H1> NAMASTE </H1>")
})


app.listen(PORT, () => {
    console.log("Connected to server");

})