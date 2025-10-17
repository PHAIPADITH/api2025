const express = require('express')
const { readdirSync} = require('fs')
const morgan = require('morgan')
const bodypaser = require('body-parser')
const cors = require('cors')
const connectDB =require('./DB/connectDB')
const app = express()

app.use(morgan('dev'))
app.use(bodypaser.json({ limit:"10mb"}))
app.use(cors())
connectDB()

readdirSync('./Routes').map((r)=>app.use('/api',require(`./Routes/${r}`)))



app.listen(8000,()=>console.log("Server is running port 8000"))