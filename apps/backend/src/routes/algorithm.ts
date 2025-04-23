import express, { Router, Request, Response } from 'express';
import { Prisma } from 'database';
import PrismaClient from '../bin/prisma-client';

const router: Router = express.Router();

router.get('/', async (req: Request, res: Response) => {
    try {
        const data = await PrismaClient.algorithm.findMany();
        res.status(200).send(data);
    } catch (error) {
        console.error(error);
        res.sendStatus(400);
    }
});

// get all data from service request table
router.put('/:name', async function (req: Request, res: Response) {
    try {
        const data = await PrismaClient.algorithm.updateMany({
            data: {
                name: req.params.name,
            },
        });
        res.status(200).send(data);
    } catch (error) {
        console.error(error);
    }
});

export default router;
