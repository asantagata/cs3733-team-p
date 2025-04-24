class Node {
    node_id: number;
    xCoord: number;
    yCoord: number;
    public name: string | null;
    public type: string;
    public floor: string;
    public building: string;
    public isDirectory: boolean;

    constructor(
        node_id: number,
        xCoord: number,
        yCoord: number,
        name: string | null,
        type: string,
        floor: string,
        building: string,
        isDirectory: boolean
    ) {
        this.node_id = node_id;
        this.xCoord = xCoord;
        this.yCoord = yCoord;
        this.name = name;
        this.type = type;
        this.floor = floor;
        this.building = building;
        this.isDirectory = isDirectory;
    }
}

export default Node;
