import { API_ROUTES } from 'common/src/constants.ts';

// Class for a Node object
export interface Node {
    id: number;
    xCoord: number;
    yCoord: number;
}

export interface Edge {
    node1: Node;
    node2: Node;
    length: number;
}



 export const nodes: Node[] = [
    {id: 0, xCoord: 299, yCoord: 555},
    {id: 1, xCoord: 305, yCoord: 382},
    {id: 2, xCoord: 248, yCoord: 387},
    {id: 3, xCoord: 300, yCoord: 500},
    {id: 4, xCoord: 387, yCoord: 400},
    {id: 5, xCoord: 642, yCoord: 350},
    {id: 6, xCoord: 637, yCoord: 260},
    {id: 7, xCoord: 600, yCoord: 300},
    // Test
    {id: 8, xCoord: 800, yCoord: 300}
]

export const edges: Edge[] = [
    {node1: nodes[0], node2: nodes[1], length: 2},
    {node1: nodes[0], node2: nodes[3], length: 4},
    {node1: nodes[0], node2: nodes[5], length: 4},
    {node1: nodes[1], node2: nodes[2], length: 4},
    {node1: nodes[3], node2: nodes[4], length: 4},
    {node1: nodes[5], node2: nodes[6], length: 4},
    {node1: nodes[6], node2: nodes[7], length: 4}
]

// Returns an array of ids representing the fastest path from start to finish
function BreadthFirstSearchStart(startId: number, endId: number, nodes: Node[], edges: Edge[]) {

    interface Connection {
        connected: Node[];
    }

    function BFS(curId: number, endId: number, adjList: Connection[], visited: number[], path: number[]): number[] {
        const empty: number[] = [];

        if (curId === endId) {
            visited.push(curId);
            return [...path, curId];
        }

        if (!visited.includes(curId)) {
            visited.push(curId);
            for (let i = 0; i < adjList[curId].connected.length; i++) {
                let newPath = BFS(adjList[curId].connected[i].id, endId, adjList, visited, [...path, curId])
                if (newPath.length != 0) {
                    return newPath;
                }
            }
        }
        return empty;
    }


    if (startId === endId) {
        return [nodes[startId]];
    }

    let adjList: Connection[] = new Array<Connection>(nodes.length)
    for (let i = 0; i < nodes.length; i++) {
        adjList[i] = {connected: []}
    }



    for (let i = 0; i < edges.length; i++) {
        let node1 = edges[i].node1;
        let node2 = edges[i].node2;
        adjList[node1.id].connected.push(node2);
        adjList[node2.id].connected.push(node1);
    }

    let visited: number[] = [];
    let path: number[] = [];

    return BFS(startId, endId, adjList, visited, path).map((i) => nodes[i]);
}

export default BreadthFirstSearchStart;
