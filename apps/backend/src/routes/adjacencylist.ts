import { Node, Edge } from 'common/src/nodes.ts';
import prismaClient from '../bin/prisma-client';

class AdjacencyList {
    public connections: Map<Node, Node[]>;

    constructor(nodes: Node[], edges: Edge[]) {
        //console.log(edges);
        //console.log(nodes.find((x) => x.node_id == edges[0].startNodeID));
        //console.log(edges.map((e) => [e.startNode, e.endNode]));
        this.connections = new Map();
        for (const n of nodes) {
            this.connections.set(n, []);
        }
        for (const e of edges) {
            const startNode = nodes.find((x) => x.node_id == e.startNodeID)!;
            const endNode = nodes.find((x) => x.node_id == e.endNodeID)!;

            this.connections.set(startNode, [...this.connections.get(startNode)!, endNode]);
            this.connections.set(endNode, [...this.connections.get(endNode)!, startNode]);
        }
    }
}

export default AdjacencyList;
