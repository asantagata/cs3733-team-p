import { Node, Edge, Connection } from 'common/src/nodes.ts';
import PrismaClient from '../bin/prisma-client';
import prismaClient from '../bin/prisma-client';

const AdjacencyList = async (): Promise<Connection[]> => {
    const nodes: Node[] = await prismaClient.node.findMany();
    const edges: Edge[] = await prismaClient.edge.findMany();

    let adjList: Connection[] = new Array<Connection>(nodes.length);
    for (let i = 0; i < nodes.length; i++) {
        adjList[i] = { connected: [] };
    }

    for (let i = 0; i < edges.length; i++) {
        let node1 = nodes[edges[i].node1Id];
        let node2 = nodes[edges[i].node2Id];
        adjList[node1.node_id].connected.push(node2);
        adjList[node2.node_id].connected.push(node1);
    }

    return adjList;
};

export default AdjacencyList();
