import { Node, Edge } from 'common/src/nodes.ts';
import prismaClient from '../bin/prisma-client';

const AllNodesAndEdges = async (buildingHyphenFloor: string): Promise<[Node[], Edge[]]> => {
    const building = buildingHyphenFloor.split('-')[0];
    const floor = buildingHyphenFloor.split('-')[1];

    const nodes: Node[] = await prismaClient.node.findMany({
        where: {
            floor: floor,
            building: building,
        },
    });
    const edges: Edge[] = await prismaClient.edge.findMany({
        where: {
            floor: floor,
            building: building,
        },
    });

    console.log(nodes, edges);

    return [nodes, edges];
};

export default AllNodesAndEdges;
