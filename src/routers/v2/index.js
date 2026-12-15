import express from 'express';
import categoryRouter from './category.router.js';

const v2Router = express.Router();

v2Router.use('/category' , categoryRouter);

export default v2Router;