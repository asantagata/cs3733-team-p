import { Node, Edge, NodesInEdges } from 'common/src/nodes.ts';
import prismaClient from '../bin/prisma-client';

const AllNodesAndEdges = async (curFloor: string): Promise<[Node[], Edge[]]> => {
    const nodes: Node[] = await prismaClient.node.findMany({
        where: {
            floor: curFloor,
        },
    });
    let edges: Edge[] = await prismaClient.edge.findMany();
    const nodesInEdges: NodesInEdges[] = await prismaClient.nodesInEdges.findMany();

    const alreadyHaveOneNode: boolean[] = new Array<boolean>(edges.length).fill(false);

    for (let i = 0; i < nodesInEdges.length; i++) {
        if (nodes[nodesInEdges[i].node_id - 1].floor != curFloor) {
            continue;
        }
        let currentEdge = edges[nodesInEdges[i].edge_id - 1];
        if (!alreadyHaveOneNode[nodesInEdges[i].edge_id - 1]) {
            currentEdge.node1 = nodes[nodesInEdges[i].node_id - 1];
            currentEdge.floor = nodes[nodesInEdges[i].node_id - 1].floor;
            alreadyHaveOneNode[nodesInEdges[i].edge_id - 1] = true;
        } else {
            currentEdge.node2 = nodes[nodesInEdges[i].node_id - 1];
        }
    }

    return [nodes, edges];
};

export default AllNodesAndEdges;
