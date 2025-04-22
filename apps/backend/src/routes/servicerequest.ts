import express, { Router, Request, Response } from 'express';
import { Prisma } from 'database';
import PrismaClient from '../bin/prisma-client';

const router: Router = express.Router();

router.post('/', async function (req: Request, res: Response) {
    console.log(req.body);
    const serviceRequestAttempt: Prisma.ServiceRequestCreateInput = req.body;
    try {
        await PrismaClient.serviceRequest.create({
            data: serviceRequestAttempt,
        });
        console.log('Saved service request: ', serviceRequestAttempt);
    } catch (error) {
        console.error(error);
        res.sendStatus(400);
    }
    res.sendStatus(200);
});

// get all data from service request table
router.get('/', async function (req: Request, res: Response) {
    try {
        const data = await PrismaClient.serviceRequest.findMany();
        res.send(data);
        res.sendStatus(200);
    } catch (error) {
        console.error(error);
        res.sendStatus(400);
    }
});

// delete service request and associated
router.delete('/:id', async function (req: Request, res: Response) {
    try {
        const deleteServiceRequest = await PrismaClient.serviceRequest.delete({
            where: {
                id: parseInt(req.params.id),
            },
        });
        res.status(200).send(deleteServiceRequest);
    } catch (error) {
        console.error(error);
    }
});

export default router;
