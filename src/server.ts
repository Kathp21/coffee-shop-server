import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import menuRouter from './router/menu'

dotenv.config()

const app = express()
app.use(cors())

app.use('/menu', menuRouter)


const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Service is running on port ${PORT}`)
})