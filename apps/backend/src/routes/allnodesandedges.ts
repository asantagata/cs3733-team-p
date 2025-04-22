import { Node, Edge } from 'common/src/nodes.ts';
import prismaClient from '../bin/prisma-client';

const AllNodesAndEdges = async (
    buildingHyphenFloor: string
): Promise<[Node[], Edge[], number, number]> => {
    const building = buildingHyphenFloor.split('-')[0];
    const floor = buildingHyphenFloor.split('-')[1];

    const nodes: Node[] = await prismaClient.node.findMany();
    const edges: Edge[] = await prismaClient.edge.findMany();

    console.log(nodes, edges);

    return [
        nodes.filter((n) => n.floor == floor && n.building == building),
        edges.filter((n) => n.floor == floor && n.building == building),
        nodes.length,
        edges.length,
    ];
};

export default AllNodesAndEdges;
