import { Node, Edge, NodesInEdges } from 'common/src/nodes.ts';
import prismaClient from '../bin/prisma-client';

/*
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
        const curNodeArray = nodes.filter((n) => n.node_id == nodesInEdges[i].node_id);
        if (curNodeArray.length == 0) {
            continue;
        }
        const curNode = curNodeArray[0];
        let currentEdge = edges[nodesInEdges[i].edge_id - 1];
        if (!alreadyHaveOneNode[nodesInEdges[i].edge_id - 1]) {
            currentEdge.node1 = curNode;
            currentEdge.floor = curNode.floor;
            alreadyHaveOneNode[nodesInEdges[i].edge_id - 1] = true;
        } else {
            currentEdge.node2 = curNode;
        }
    }

    return [nodes, edges];
};

export default AllNodesAndEdges;
*/
