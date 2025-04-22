import express, { Router, Request, Response } from 'express';
import PrismaClient from '../bin/prisma-client';
import prismaClient from '../bin/prisma-client';

const router: Router = express.Router();

// import data to database
router.post('/import', async function (req: Request, res: Response) {
    const locations = req.body;
    //console.log(locations);

    // specify data
    try {
        const data = locations.map((loc: any) => ({
            node_id: parseInt(loc.node_id),
            xCoord: parseFloat(loc.xCoord),
            yCoord: parseFloat(loc.yCoord),
            floor: loc.floor,
            building: loc.building,
            name: loc.name,
            type: loc.type,
            isDirectory: loc.isDirectory.toUpperCase() == 'TRUE',
        }));

        // Clear the table before inserting new data
        await prismaClient.node.deleteMany();

        // create new data in table
        await prismaClient.node.createMany({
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

// import data to database
router.post('/import/edge', async function (req: Request, res: Response) {
    const edge = req.body;

    try {
        const data = edge.map((loc: any) => ({
            edge_id: parseInt(loc.edge_id),
            startNodeID: parseInt(loc.startNodeID),
            endNodeID: parseInt(loc.endNodeID),
            floor: loc.floor,
            building: loc.building,
        }));

        // Clear the table before inserting new data
        await prismaClient.edge.deleteMany();

        // create new data in table
        await prismaClient.edge.createMany({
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
        const data = await prismaClient.node.findMany();
        res.status(200).json(data); // send raw JSON
    } catch (error) {
        console.error('Export Error:', error);
        res.status(500).json({ error: 'Failed to export data' });
    }
});

router.get('/export/edge', async function (req: Request, res: Response) {
    try {
        const data = await prismaClient.edge.findMany();
        res.status(200).json(data); // send raw JSON
    } catch (error) {
        console.error('Export Error:', error);
        res.status(500).json({ error: 'Failed to export data' });
    }
});

export default router;
