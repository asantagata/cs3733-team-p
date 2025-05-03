import express, { Router, Request, Response } from 'express';
import { Prisma } from 'database';
import PrismaClient from '../bin/prisma-client';

const router: Router = express.Router();

router.post('/', async function (req: Request, res: Response) {
    const forumPostAttempt: Prisma.ForumPostCreateInput = req.body;
    console.log(forumPostAttempt);
    try {
        const serviceRequest = await PrismaClient.forumPost.create({
            data: forumPostAttempt,
        });

        //await Prisma.Client.serviceRequest.create({})
        console.log(forumPostAttempt);
        res.status(200).send({ message: 'Thank you for this forum post' });
    } catch (error) {
        console.error(error);
        res.sendStatus(400);
    }
});

router.get('/', async function (req: Request, res: Response) {
    try {
        const data = await PrismaClient.forumPost.findMany();
        console.log(data);
        res.status(200).send(data);
    } catch (error) {
        console.error(error);
        res.sendStatus(400);
    }
});

export default router;
