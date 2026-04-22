import express from 'express';
import dotenv from 'dotenv';
import { connect } from './config/DB.js';
import favoritesRoutes from './routes/favorites.js';
import cors from 'cors';
import authRouter from './routes/auth.js';
import passport from 'passport';
import googleStrategy from './strategy/googleStrategy.js';
import cartRoutes from './routes/cart.js';



dotenv.config();
connect();



const app = express();



app.use(cors());
app.use(express.json());



app.get('/', (request, response) => {
    response.status(200).json({ message: 'James gatto' })
});


passport.use(googleStrategy);


app.use('/favorites', favoritesRoutes);
app.use('/auth', authRouter);
app.use('/cart', cartRoutes);

app.listen(process.env.PORT, () => {
    console.log("server in ascolto")
});