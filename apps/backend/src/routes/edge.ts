class Edge {
    public edge_id: number;
    public floor: string;
    public building: string;
    public startNodeID: number;
    public endNodeID: number;

    constructor(
        edge_id: number,
        floor: string,
        building: string,
        startNodeID: number,
        endNodeID: number
    ) {
        this.edge_id = edge_id;
        this.floor = floor;
        this.building = building;
        this.startNodeID = startNodeID;
        this.endNodeID = endNodeID;
    }
}

export default Edge;
