import express, { Router, Request, Response } from 'express';
import { Prisma } from 'database';
import PrismaClient from '../bin/prisma-client';

const router: Router = express.Router();

router.get('/', async function (req: Request, res: Response) {
    try {
        const data = await PrismaClient.employee.findMany();
        console.log(data);
        res.send(data);
    } catch (error) {
        console.error(error);
        res.sendStatus(400);
    }
});

// for login
router.post('/login', async function (req: Request, res: Response) {
    const data: { username: string; password: string } = req.body;
    console.log(data);

    try {
        // find employee in the Employee table using BOTH unique username and password
        let employee = await PrismaClient.employee.findFirst({
            where: {
                username: data.username,
                password: data.password,
            },
        });
        // check if employee exist
        if (!employee) {
            // send error if not exist
            res.sendStatus(404);
        }
        res.status(200).json(employee); // send 200 (employee's JSON data back) if exists. If you want only firstName or similar, put employee.firstName
    } catch (error) {
        console.error(error);
        res.sendStatus(400);
    }
});

export default router;
