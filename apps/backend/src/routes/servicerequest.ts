import express, { Router, Request, Response } from 'express';
import { Prisma } from 'database';
import PrismaClient from '../bin/prisma-client';

const router: Router = express.Router();

router.post('/', async function (req: Request, res: Response) {
    const serviceRequestAttempt: Prisma.ServiceRequestCreateInput = req.body;
    try {
        await PrismaClient.serviceRequest.create({ data: serviceRequestAttempt });
        console.log('Saved service request: ', serviceRequestAttempt);
    } catch (error) {
        console.error(error);
        res.sendStatus(400);
    }
    res.sendStatus(200);
});

router.get('/:id', async function (req: Request, res: Response) {
    try {
        const result = await PrismaClient.serviceRequest.findMany();
        res.json(result);
    } catch (error) {
        console.error(error);
        res.sendStatus(500);
    }
});

export default router;
