import express, { Router, Request, Response } from 'express';
import { Node, Edge } from 'common/src/nodes.ts';
import BreadthFirstSearch from './breadthfirst.ts';
import AdjacencyList from './adjacencylist.ts';
import AllNodesAndEdges from './allnodesandedges.ts';
import prismaClient from '../bin/prisma-client.ts';
import DepthFirstSearchStart from './depthfirst.ts';
import Graph from './graph.ts';
import BreadthFirst from './breadthfirst.ts';
import DepthFirst from './depthfirst.ts';

const router: Router = express.Router();
const graph: Graph = new Graph();

router.get('/:method/:floor/:startid/:endid', async function (req: Request, res: Response) {
    const floor: string = String(req.params.floor);
    const startID: number = Number(req.params.startid); // always -1 rn
    const endID: number = Number(req.params.endid);
    const method: string = String(req.params.method);

    try {
        if (method == 'pathfind') {
            // if (method === 'breadthfirst') {
            //     graph.setPathMethod(new BreadthFirst());
            // } else if (method === 'depthfirst') {
            //     graph.setPathMethod(new DepthFirst());
            // }

            let startNode: Node | null = null;
            let endNode: Node | null = null;

            if (endID >= 0) {
                endNode = graph.nodes.find((x) => x.node_id == endID)!;
                if (endNode.floor == '1') {
                    startNode = graph.nodes.find(
                        (n) =>
                            n.floor == endNode!.floor &&
                            n.building == endNode!.building &&
                            n.type == 'INIT'
                    )!;
                } else {
                    startNode = graph.nodes.find(
                        (n) =>
                            n.floor == endNode!.floor &&
                            n.building == endNode!.building &&
                            n.type == 'ELEV'
                    )!;
                }
            } else if (endID == -2) {
                startNode = graph.nodes.find(
                    (n) => n.floor == '1' && n.building == 'PP' && n.type == 'INIT'
                )!;
                endNode = graph.nodes.find(
                    (n) => n.floor == '1' && n.building == 'PP' && n.type == 'ELEV'
                )!;
            }

            console.log(startNode);
            console.log(endNode);
            //console.log(nodes);

            const path: Node[] = graph.performMethod(startNode!, endNode!);
            res.status(200).send(JSON.stringify(path));
        } else if (method === 'editor') {
            const [nodes, edges, nNodes, nEdges] = await AllNodesAndEdges(floor);
            res.status(200).send(
                JSON.stringify({
                    nodes: nodes,
                    edges: edges,
                    nNodes: nNodes,
                    nEdges: nEdges,
                })
            );
        } else {
            res.status(422).send();
        }
    } catch (error) {
        /*
        const adjList = await AdjacencyList;

        const path: Node[] = BreadthFirstSearch(
            adjList[startID - 1].self,
            adjList[endID - 1].self,
            adjList
        );

        console.log(path);

        res.status(200).send(JSON.stringify(path));

         */
        console.error('Export Error:', error);
        res.status(500).json({ error: 'Failed to export data' });
    }
});

router.get('/', async function (req: Request, res: Response) {
    try {
        const data = await prismaClient.node.findMany();
        res.status(200).send(data);
    } catch (error) {
        console.log(error);
        res.status(500);
    }
});

router.get('/directory', async function (req: Request, res: Response) {
    try {
        const data = await prismaClient.node.findMany({
            where: {
                isDirectory: true,
            },
        });
        res.status(200).send(data);
    } catch (error) {
        console.log(error);
        res.status(500);
    }
});

router.get('/setalgo/:algo', async function (req: Request, res: Response) {
    try {
        const algo: string = String(req.params.algo);
        if (algo === 'breadthfirst') {
            graph.setPathMethod(new BreadthFirst());
        } else if (algo === 'depthfirst') {
            graph.setPathMethod(new DepthFirst());
        }
        res.status(200).send(algo);
    } catch (error) {
        console.log(error);
        res.status(500);
    }
});

// Replace nodes
router.post('/editor/:floor/:building/nodes', async (req: Request, res: Response) => {
    const floor = req.params.floor;
    const building = decodeURIComponent(req.params.building);
    const nodes: Node[] = req.body;

    try {
        // clear edges too
        // await prismaClient.edge.deleteMany({
        //     where: {
        //         floor: floor,
        //         building: building,
        //     },
        // });
        await prismaClient.node.deleteMany({
            where: {
                floor: floor,
                building: building,
            },
        });
        await prismaClient.node.createMany({ data: nodes });

        res.status(200).send({ message: 'Nodes updated successfully' });
    } catch (error) {
        console.error('Error updating nodes:', error);
        res.status(500).json({ error: 'Failed to update nodes' });
    }
});

// Replace edges
router.post('/editor/:floor/:building/edges', async (req: Request, res: Response) => {
    const floor: string = req.params.floor;
    const building = decodeURIComponent(req.params.building);
    const edges: Edge[] = req.body;

    try {
        await prismaClient.edge.deleteMany({
            where: {
                floor: floor,
                building: building,
            },
        });
        await prismaClient.edge.createMany({ data: edges });

        res.status(200).send({ message: 'Edges updated successfully' });
    } catch (error) {
        console.error('Error updating edges:', error);
        res.status(500).json({ error: 'Failed to update edges' });
    }
});

export default router;
