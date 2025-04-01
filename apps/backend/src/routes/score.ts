import express, { Router, Request, Response } from 'express';
import { Prisma } from 'database';
import PrismaClient from '../bin/prisma-client';

const router: Router = express.Router();

router.post('/', async function (req: Request, res: Response) {
    const scoreAttempt: Prisma.ScoreCreateInput = req.body;
    // Attempt to save the score
    try {
        // Attempt to create in the database
        await PrismaClient.score.create({ data: scoreAttempt });
        console.info('Successfully saved score'); // Log that it was successful
    } catch (error) {
        // Log any failures
        console.error(`Unable to save score attempt ${scoreAttempt}: ${error}`);
        res.sendStatus(400); // Send error
        return; // Don't try to send duplicate statuses
    }

    res.sendStatus(200); // Otherwise say it's fine
});

// Whenever a get request is made, return the latest score
router.get('/', async function (req: Request, res: Response) {
    // Fetch the latest score from database
    let score = await PrismaClient.score.findFirst({
        orderBy: {
            time: 'desc',
        },
    });

    // If the score doesn't exist
    if (score == null) {
        // Log that (it's a problem)
        console.error('No score found in database!');
        res.sendStatus(204); // Send HTTP code 204 (no data)
    } else {
        // Otherwise, send the score
        res.send(score);
    }
});

router.get('/test/:id', async function (req: Request, res: Response): Promise<any> {
    const { id } = req.params;
    console.log('HELLO');

    try {
        let score = await PrismaClient.score.findFirst({
            where: { id: Number(id) },
        });

        if (!score) {
            console.error(`No score found with ID ${id}`);
            return res.sendStatus(404);
        }
        res.send(score);
    } catch (error) {
        console.error(`Error retrieving score with ID ${id}: ${error}`);
        res.sendStatus(500); // Internal server error
    }
});

router.get('/all', async function (req: Request, res: Response): Promise<any> {
    console.log('HELLO');

    try {
        let score = await PrismaClient.score.findMany();
        if (!score) {
            return res.sendStatus(404);
        }
        res.send(score);
    } catch (error) {
        res.sendStatus(500); // Internal server error
    }
});

export default router;
