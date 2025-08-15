import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import cookieParser from 'cookie-parser'
import userRouter from './routes/user.route.js'
import companyRouter from './routes/company.route.js'
import jobRouter from './routes/job.route.js'
import applicationRouter from './routes/application.route.js'
import dotenv from 'dotenv'
import fileUpload from 'express-fileupload'
dotenv.config({})

const app = express()

app.use(express.json())
app.use(cookieParser())
app.use(express.urlencoded({ extended: true }))

app.use(fileUpload({
    useTempFiles : true
}));

app.use(cors({
    origin: true,
    methods: ["POST", "GET", "PUT", "DELETE"],
    credentials: true
}))

app.use('/api/v1/user', userRouter)
app.use('/api/v1/company', companyRouter)
app.use('/api/v1/job', jobRouter)
app.use('/api/v1/application', applicationRouter)

mongoose.connect(process.env.MONGO_URI, {
    dbName: "DATABASE"
}).then(() => {
    console.log("Database connented");
})

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`server running on ${port}`);
})