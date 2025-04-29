import { Node, Edge } from 'common/src/nodes.ts';

class AdjacencyList {
    public connections: Map<Node, { node: Node; distance: number }[]>;

    constructor(nodes: Node[], edges: Edge[]) {
        //console.log(edges);
        //console.log(nodes.find((x) => x.node_id == edges[0].startNodeID));
        //console.log(edges.map((e) => [e.startNode, e.endNode]));
        this.connections = new Map();
        for (const n of nodes) {
            this.connections.set(n, []);
        }
        for (const e of edges) {
            const startNode: Node = nodes.find((x) => x.node_id == e.startNodeID)!;
            const endNode: Node = nodes.find((x) => x.node_id == e.endNodeID)!;
            const distance: number = Math.sqrt(
                Math.pow(endNode.xCoord - startNode.xCoord, 2) +
                    Math.pow(endNode.yCoord - startNode.yCoord, 2)
            );

            this.connections.set(startNode, [
                ...this.connections.get(startNode)!,
                { node: endNode, distance: distance },
            ]);
            this.connections.set(endNode, [
                ...this.connections.get(endNode)!,
                { node: startNode, distance: distance },
            ]);
        }
    }
}
export default AdjacencyList;
