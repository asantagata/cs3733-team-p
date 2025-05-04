import express, { Router, Request, Response } from 'express';
import prismaClient from '../bin/prisma-client';

const router: Router = express.Router();

router.post('/:initials/:wave', async (req: Request, res: Response) => {
    const waves = parseInt(req.params.wave);
    const initials: string = req.params.initials.substring(0, 3).toUpperCase();

    try {
        const newEntry = await prismaClient.leaderboard.create({
            data: {
                initials,
                wave: waves,
            },
        });

        res.status(201).json(newEntry);
    } catch (error) {
        console.error('Error updating leaderboard', error);
        res.status(500).json({ error: 'Failed to create leaderboard entry' });
    }
});

router.get('/', async (req: Request, res: Response) => {
    try {
        const leaderboard = await prismaClient.leaderboard.findMany({
            orderBy: {
                wave: 'desc',
            },
            take: 10,
        });
        res.json(leaderboard);
    } catch (error) {
        console.error('Error fetching leaderboard', error);
        res.status(500).json({ error: 'Failed to fetch leaderboard' });
    }
});

export default router;
