import express from 'express';
import categoryRouter from './category.router.js';
import roleRouter from './role.router.js';

const v2Router = express.Router();

v2Router.use('/category' , categoryRouter);

v2Router.use('/role' , roleRouter);

export default v2Router;