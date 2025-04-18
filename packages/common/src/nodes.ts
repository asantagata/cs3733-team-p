export interface Node {
    node_id: number;
    xCoord: number;
    yCoord: number;
    name: string | null;
    type: string;
    floor: string;
    building: string;
    isDirectory: boolean;
}

export interface Edge {
    edge_id: number;
    floor: string;
    building: string;
    startNodeID: number;
    startNode?: Node;
    endNodeID: number;
    endNode?: Node;
}
