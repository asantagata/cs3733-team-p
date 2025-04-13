import express, { Router, Request, Response } from 'express';
import { Prisma } from 'database';
import PrismaClient from '../bin/prisma-client';

const router: Router = express.Router();

router.get('/', async function (req: Request, res: Response) {
    try {
        const data = await PrismaClient.interpreterRequest.findMany({
            include: {
                request: true,
            },
        });
        res.status(200).send(data);
    } catch (error) {
        console.error(error);
        res.sendStatus(400);
    }
});

export default router;
