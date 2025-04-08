import { API_ROUTES } from 'common/src/constants.ts';

// TESTING
// To test, select the 'current file' run option and run it normally (not yarn dev)
// You can change the start and end nodes manually at the start of the function




// Class for a connection
interface Connection {
    connectedNodeId: number;
    distance: number;
}

// Class for a Node object
interface Node {
    id: number;
    xCoord: number;
    yCoord: number;
    connections: Connection[];
}

/*
    Hardcoded array of nodes to start with
    It should be noted that breadth first search is NOT optimized to find the FASTEST path, only the FIRST path it finds
    That being said, changing the distances in the connections does NOT alter the path, but changing the ORDER of the connections as well as the ENDPOINTS will.
*/


export const nodes: Node[] = [
    {id: 0, xCoord: 0, yCoord: 0, connections: [
            {connectedNodeId: 1, distance: 2},
            {connectedNodeId: 2, distance: 4}
        ]},
    {id: 1, xCoord: 1, yCoord: 1, connections: [
            {connectedNodeId: 0, distance: 2},
            {connectedNodeId: 2, distance: 3},
        ]},
    {id: 2, xCoord: 0, yCoord: 0, connections: [
            {connectedNodeId: 0, distance: 4},
            {connectedNodeId: 1, distance: 3},
            {connectedNodeId: 3, distance: 2},
            {connectedNodeId: 4, distance: 4}
        ]},
    {id: 3, xCoord: 0, yCoord: 0, connections: [
            {connectedNodeId: 2, distance: 2},
            {connectedNodeId: 4, distance: 1},
        ]},
    {id: 4, xCoord: 0, yCoord: 0, connections: [
            {connectedNodeId: 2, distance: 4},
            {connectedNodeId: 3, distance: 1},
        ]},
]



// Returns an array of ids representing the fastest path from start to finish
function BreadthFirstSearch(startNode: Node, endNode: Node, nodes:Node[]) {

    /*
    // For testing purposes, these variables define the start and end points of the search
    const startNode: Node = nodes[3];
    const endNode: Node = nodes[3];
     */

    // FIFO array of visited nodes
    // Use nextNodes.shift() to pop the first element of the array
    // Use push to add a new element to the end of the array
    let nextNodes: Node[] = [];

    // Array storing the order in which the nodes were visited
    let visitOrder: number[] = [];

    // Starting node add to queue
    nextNodes.push(startNode);

    // Current node
    let curNode: Node;

    if (startNode == endNode) {
        visitOrder.push(startNode.id);
        return visitOrder;
    }

    // Setup for infinite loop
    let loop: number = 1;
    outerLoop: while (loop == 1) {

        // Pop next item in queue and visit it
        curNode = (nextNodes.shift() as Node);
        visitOrder.push(curNode.id);

        for (let i = 0; i < curNode.connections.length; i++) {
            for (let j = 0; j < visitOrder.length; j++) {
                if (curNode.connections[i].connectedNodeId == endNode.id) {
                    visitOrder.push(curNode.connections[i].connectedNodeId);
                    break outerLoop;
                }
                if (visitOrder[j] != curNode.connections[i].connectedNodeId) {
                    nextNodes.push(nodes[curNode.connections[i].connectedNodeId]);
                }
            }
        }


    }

    // Array of coordinates
    let coords = [];
    const visitLength = visitOrder.length;

    // Converts the visited ids into visited coordinates and stores them as objects in coords
    for (let i = 0; i < visitLength; i++) {
        let newCoord = nodes[visitOrder.shift() as number];
        let x = newCoord.xCoord;
        let y = newCoord.yCoord;
        coords.push({x, y});
    }

    return coords;
}

export default BreadthFirstSearch;
