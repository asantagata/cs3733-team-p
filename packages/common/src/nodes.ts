export interface Node {
    node_id: number;
    xCoord: number;
    yCoord: number;
}

export interface Edge {
    edge_id: number;
    distance: number;
    node1Id: number;
    node2Id: number;
}

export interface Connection {
    connected: Node[];
}
