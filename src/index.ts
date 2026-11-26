import express from "express"
import cors from "cors"
import dotenv from "dotenv"
dotenv.config()

const app = express()

app.use(express.json())
app.use(cors({
    origin:"*"
}))

app.get("/health",(req,res)=>{
    res.status(200).json(
        {
            message:"chat application server is running "
        }
    )
})
const port =process.env.PORT
app.listen(port,()=>{
    console.log("seerver running on port 3000")
})