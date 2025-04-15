import express, { Router, Request, Response } from 'express';
import PrismaClient from '../bin/prisma-client';
import prismaClient from '../bin/prisma-client';

const router: Router = express.Router();

// import data to database
router.post('/', async function (req: Request, res: Response) {
    const locations = req.body;
    console.log(locations);

    // specify data
    try {
        const data = locations.map((loc: any) => ({
            name: loc.name,
            department: loc.department || null,
            floor: parseInt(loc.floor),
            building: loc.building,
            side: loc.side,
            node_id: parseInt(loc.node_id),
        }));

        // Clear the table before inserting new data
        await prismaClient.hospitalLocation.deleteMany();

        // create new data in table
        await prismaClient.hospitalLocation.createMany({
            data,
        });

        // Send success notice back to frontend
        //res.json({ message: 'Data imported successfully' });
        res.status(200).json({ message: 'Data imported successfully!' });
    } catch (error) {
        console.error('Import Error:', error);
        res.status(500).json({ error: 'Failed to import data' });
    }
});

// export data of hospital location, a little different from backend/src/routes/hospitallocation.ts
router.get('/export', async function (req: Request, res: Response) {
    try {
        const data = await prismaClient.hospitalLocation.findMany();
        res.status(200).json(data); // send raw JSON
    } catch (error) {
        console.error('Export Error:', error);
        res.status(500).json({ error: 'Failed to export data' });
    }
});

export default router;
