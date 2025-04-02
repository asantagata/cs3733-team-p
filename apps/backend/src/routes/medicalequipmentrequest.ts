import express, { Router, Request, Response } from 'express';
import { Prisma } from 'database';
import PrismaClient from '../bin/prisma-client';

const router: Router = express.Router();

router.post('/', async function (req: Request, res: Response) {
    const serviceRequestAttempt: Prisma.ServiceRequestCreateInput = req.body;

    try {
        const serviceRequest = await PrismaClient.serviceRequest.create({
            data: serviceRequestAttempt,
        });

        //await Prisma.Client.serviceRequest.create({})
        console.log(serviceRequestAttempt);
    } catch (error) {
        console.error(error);
        res.sendStatus(400);
    }
    res.sendStatus(200);
});

export default router;
