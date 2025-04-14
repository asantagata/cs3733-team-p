import express, { Router, Request, Response } from 'express';
import { Node, Edge, Connection } from 'common/src/nodes.ts';
import BreadthFirstSearch from 'common/src/breadthfirst.ts';
import AdjacencyList from './adjacencylist.ts';
import PrismaClient from '../bin/prisma-client';
import prismaClient from '../bin/prisma-client';

const router: Router = express.Router();

router.get('/:startid/:endid', async function (req: Request, res: Response) {
    const startID: number = Number(req.params.startid);
    const endID: number = Number(req.params.endid);

    try {
        const adjList = await AdjacencyList;

        const path: Node[] = BreadthFirstSearch(
            adjList[startID].self,
            adjList[endID].self,
            adjList
        );

        res.status(200).send(JSON.stringify(path));
    } catch (error) {
        console.error('Export Error:', error);
        res.status(500).json({ error: 'Failed to export data' });
    }
});

export default router;
