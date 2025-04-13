import express, { Router, Request, Response } from 'express';
import { Node, Edge, Connection } from 'common/src/nodes.ts';
import BreadthFirstSearch from 'common/src/breadthfirst.ts';
import AdjacencyList from './adjacencylist.ts';
import PrismaClient from '../bin/prisma-client';
import prismaClient from '../bin/prisma-client';

const router: Router = express.Router();

router.post('/', async function (req: Request, res: Response) {
    const params: Node[] = JSON.parse(req.body);
    console.log(params);

    try {
        const startNode: Node = params[0];
        const endNode: Node = params[1];

        const adjList = await AdjacencyList;

        const path: Node[] = BreadthFirstSearch(startNode, endNode, adjList);

        res.status(200).json({ message: 'Path generated successfully!' });

        res.send(JSON.stringify(path));

        res.status(200).json({ message: 'Path sent successfully!' });
    } catch (error) {
        console.error('Export Error:', error);
        res.status(500).json({ error: 'Failed to export data' });
    }
});
