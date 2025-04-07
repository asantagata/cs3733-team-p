import express, { Router, Request, Response } from 'express';
import PrismaClient from '../bin/prisma-client';
import prismaClient from '../bin/prisma-client';

const router: Router = express.Router();

// import data to database
router.post('/', async function (req: Request, res: Response) {
    const locations = req.body;

    try {
        const data = locations.map((loc: any) => ({
            name: loc.name,
            department: loc.department || null,
            floor: parseInt(loc.floor),
            building: loc.building,
        }));

        await prismaClient.hospitalLocation.createMany({
            data,
            skipDuplicates: true, // Avoid duplicate key errors if name already exists
        });

        // Send success notice back to frontend
        //res.json({ message: 'Data imported successfully' });
        res.status(200).json({ message: 'Data imported successfully!' });
    } catch (error) {
        console.error('Import Error:', error);
        res.status(500).json({ error: 'Failed to import data' });
    }
});

// send database data back to frontend
router.get('/', async function (req: Request, res: Response) {
    try {
        const data = await PrismaClient.hospitalLocation.findMany();
        res.send(data);
        res.status(200);
    } catch (error) {
        console.log(error);
        res.status(500);
    }
});

export default router;
