import express, { Router, Request, Response } from 'express';
import { Prisma } from 'database';
import PrismaClient from '../bin/prisma-client';

const router: Router = express.Router();

router.get('/', async (req: Request, res: Response) => {
    try {
        const serviceRequests = await PrismaClient.serviceRequest.findMany({
            where: {
                assignedUsername: {
                    not: null,
                },
            },
        });

        console.log('Service Requests with username:', serviceRequests);
        res.status(200).json(serviceRequests);
    } catch (error) {
        console.error('Error fetching ServiceRequests:', error);
        res.status(500).json({ error: 'Something went wrong' });
    }
});

export default router;
