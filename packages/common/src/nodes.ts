export interface Node {
    node_id: number;
    xCoord: number;
    yCoord: number;
    floor?: string;
}

export interface Edge {
    edge_id: number;
    distance: number;
    floor?: string;
    node1?: Node;
    node2?: Node;
}

export interface NodesInEdges {
    node_id: number;
    edge_id: number;
}

export interface Connection {
    self: Node;
    connected: Node[];
}
