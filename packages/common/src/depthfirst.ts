/*

THIS CODE FUNCTIONS!!! IT ISN'T HOOKED UP TO ANYTHING BUT IT WORKS!!!

----------------------------------------------------------------------

import { nodes, edges, Node, Edge } from './breadthfirst.ts'

function DepthFirstSearchStart(startId: number, endId: number, nodes: Node[], edges: Edge[]) {

    interface Connection {
        connected: Node[];
    }

    function DFS(curId: number, endId: number, adjList: Connection[], visited: number[], path: number[]): number[] {
        const empty: number[] = [];

        if (curId === endId) {
            visited.push(curId);
            return [...path, curId];
        }

        if (!visited.includes(curId)) {
            visited.push(curId);
            for (let i = 0; i < adjList[curId].connected.length; i++) {
                let newPath = DFS(adjList[curId].connected[i].id, endId, adjList, visited, [...path, curId])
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

    return DFS(startId, endId, adjList, visited, path).map((i) => nodes[i]);


}

export default DepthFirstSearchStart;

 */
