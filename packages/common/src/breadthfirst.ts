import { API_ROUTES } from 'common/src/constants.ts';
import {Node, Edge, Connection} from 'common/src/nodes.ts';

 /*export const nodes: Node[] = [
    {node_id: 0, xCoord: 299, yCoord: 555},
    {node_id: 1, xCoord: 305, yCoord: 382},
    {node_id: 2, xCoord: 248, yCoord: 387},
    {node_id: 3, xCoord: 300, yCoord: 500},
    {node_id: 4, xCoord: 387, yCoord: 400},
    {node_id: 5, xCoord: 642, yCoord: 350},
    {node_id: 6, xCoord: 637, yCoord: 260},
    {node_id: 7, xCoord: 600, yCoord: 300},
]

export const edges: Edge[] = [
    {node1Id: 0, node2Id: 1, distance: 2, edge_id: 0},
    {node1Id: 0, node2Id: 3, distance: 4, edge_id: 1},
    {node1Id: 0, node2Id: 5, distance: 4, edge_id: 2},
    {node1Id: 1, node2Id: 2, distance: 4, edge_id: 3},
    {node1Id: 3, node2Id: 4, distance: 4, edge_id: 4},
    {node1Id: 5, node2Id: 6, distance: 4, edge_id: 5},
    {node1Id: 6, node2Id: 7, distance: 4, edge_id: 6}
]*/

function BreadthFirstSearch(startNode: Node, endNode: Node, adjList: Connection[]) {

    if (startNode === endNode) {
        return [startNode];
    }

    let visited: Node[] = [startNode];
    let queue: Node[] = [startNode];
    let curNode: Node;
    let prevNodes: Node[] = new Array<Node>(adjList.length);
    prevNodes[0] = startNode;
    while (queue.length > 0) {
        curNode = queue.shift() as Node;

        for (let i = 0; i < adjList[curNode.node_id - 1].connected.length; i++) {
            if (!visited.includes(adjList[curNode.node_id - 1].connected[i])) {
                queue.push(adjList[curNode.node_id - 1].connected[i]);
                visited.push(adjList[curNode.node_id - 1].connected[i]);
                prevNodes[adjList[curNode.node_id - 1].connected[i].node_id - 1] = curNode
            }
        }
    }

    curNode = endNode;
    let path: Node[] = [];
    for (let i = 0; i < visited.length; i++) {
        path.unshift(curNode);
        if (curNode === startNode) {
            break;
        }
        curNode = prevNodes[curNode.node_id - 1];
    }

    return path;

}

export default BreadthFirstSearch;
