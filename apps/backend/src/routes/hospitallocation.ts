import express, { Router, Request, Response } from 'express';
import { Prisma } from 'database';
import PrismaClient from '../bin/prisma-client';

const router: Router = express.Router();

router.get('/', async function (req: Request, res: Response) {
    try {
        const data = await PrismaClient.hospitalLocation.findMany();
        res.send(data);
        res.status(200);
    } catch (error) {
        console.log(error);
        res.status(500);
    }
});

export default router;
