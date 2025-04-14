import express, { Router, Request, Response } from 'express';
import { Node, Edge, Connection } from 'common/src/nodes.ts';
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
            adjList[startID - 1].self,
            adjList[endID - 1].self,
            adjList
        );

        console.log(path);

        res.status(200).send(JSON.stringify(path));
    } catch (error) {
        console.error('Export Error:', error);
        res.status(500).json({ error: 'Failed to export data' });
    }
});

function BreadthFirstSearch(startNode: Node, endNode: Node, adjList: Connection[]) {
    if (startNode === endNode) {
        return [startNode];
    }

    let visited: Node[] = [startNode];
    let queue: Node[] = [startNode];
    let curNode: Node;
    let prevNodes: Node[] = new Array<Node>(adjList.length);
    prevNodes[0] = startNode;
    loop: while (queue.length > 0) {
        curNode = queue.shift() as Node;

        for (let i = 0; i < adjList[curNode.node_id - 1].connected.length; i++) {
            const curNeighbor = adjList[curNode.node_id - 1].connected[i];
            if (!visited.includes(curNeighbor)) {
                queue.push(curNeighbor);
                visited.push(curNeighbor);
                prevNodes[curNeighbor.node_id - 1] = curNode;
                if (curNeighbor.node_id == endNode.node_id) {
                    break loop;
                }
            }
        }
    }

    curNode = endNode;
    let path: Node[] = [];
    for (let i = 0; i < visited.length; i++) {
        path.unshift(curNode);
        if (curNode === startNode) {
            break;
        }
        curNode = prevNodes[curNode.node_id - 1];
    }

    return path;
}

export default router;
