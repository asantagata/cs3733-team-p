import { Node, Edge, Connection, NodesInEdges } from 'common/src/nodes.ts';
import PrismaClient from '../bin/prisma-client';
import prismaClient from '../bin/prisma-client';

const AdjacencyList = async (): Promise<Connection[]> => {
    const nodes: Node[] = await prismaClient.node.findMany();
    let edges: Edge[] = await prismaClient.edge.findMany();
    const nodesInEdges: NodesInEdges[] = await prismaClient.nodesInEdges.findMany();

    let adjList: Connection[] = new Array<Connection>(nodes.length);
    for (let i = 0; i < nodes.length; i++) {
        adjList[i] = { connected: [], self: nodes[i] };
    }

    for (let i = 0; i < nodesInEdges.length; i++) {
        let currentEdge = edges[nodesInEdges[i].edge_id - 1];
        if (currentEdge.node1 == undefined) {
            currentEdge.node1 = nodes[nodesInEdges[i].node_id - 1];
        } else {
            currentEdge.node2 = nodes[nodesInEdges[i].node_id - 1];
        }
    }

    console.log(nodes);
    console.log(edges);
    console.log(nodesInEdges);

    for (let i = 0; i < edges.length; i++) {
        let node1 = edges[i].node1;
        let node2 = edges[i].node2;
        adjList[node1!.node_id - 1].connected.push(node2!);
        adjList[node2!.node_id - 1].connected.push(node1!);
    }

    console.log(adjList);

    return adjList;
};

export default AdjacencyList();
