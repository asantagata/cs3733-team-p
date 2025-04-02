import express, { Router, Request, Response } from 'express';
import { Prisma } from 'database';
import PrismaClient from '../bin/prisma-client';

const router: Router = express.Router();

router.post('/', async function (req: Request, res: Response) {
    const { test1, test2 } = req.body;
    try {
        //await PrismaClient.serviceRequest.create({ data: medicalEquipmentRequestAttempt });
        console.log(test1);
        console.log(test2);
    } catch (error) {
        console.error(error);
        res.sendStatus(400);
    }
    res.sendStatus(200);
});

export default router;
