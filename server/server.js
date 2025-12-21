import express from 'express'
import cors from 'cors'
import connectDB from './configs/db.js';
import adminRouter from './routes/adminRoutes.js';
import blogRouter from './routes/blogRoutes.js';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 5000;

const app = express();

await connectDB();

// Middlewares
app.use(
  cors({
    origin: [
      'http://localhost:5173',
      'https://ai-blog-appkunal.vercel.app'
    ],
    credentials: true,
  })
);


app.use(express.json());

// Routes
app.get('/', (req,res) =>{
    res.send("api is working")
})

app.use('/api/admin',adminRouter)
app.use('/api/blog',blogRouter)


app.listen(PORT , ()=>{
    console.log(`server is running on port: ${PORT}`)
})

export default app;
