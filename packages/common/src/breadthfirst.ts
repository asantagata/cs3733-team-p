import { API_ROUTES } from 'common/src/constants.ts';
import {Node, Edge, Connection} from 'common/src/nodes.ts';

//  export const nodes: Node[] = [
//     {id: 0, xCoord: 299, yCoord: 555},
//     {id: 1, xCoord: 305, yCoord: 382},
//     {id: 2, xCoord: 248, yCoord: 387},
//     {id: 3, xCoord: 300, yCoord: 500},
//     {id: 4, xCoord: 387, yCoord: 400},
//     {id: 5, xCoord: 642, yCoord: 350},
//     {id: 6, xCoord: 637, yCoord: 260},
//     {id: 7, xCoord: 600, yCoord: 300},
// ]
//
// export const edges: Edge[] = [
//     {node1: nodes[0], node2: nodes[1], length: 2},
//     {node1: nodes[0], node2: nodes[3], length: 4},
//     {node1: nodes[0], node2: nodes[5], length: 4},
//     {node1: nodes[1], node2: nodes[2], length: 4},
//     {node1: nodes[3], node2: nodes[4], length: 4},
//     {node1: nodes[5], node2: nodes[6], length: 4},
//     {node1: nodes[6], node2: nodes[7], length: 4}
// ]

// function BreadthFirstSearch(startNode: Node, endNode: Node, adjList: Connection[]) {
//
//     if (startNode === endNode) {
//         return [startNode];
//     }
//
//     let visited: Node[] = [startNode];
//     let queue: Node[] = [startNode];
//     let curNode: Node;
//     let prevNodes: Node[] = new Array<Node>(nodes.length);
//     prevNodes[0] = startNode;
//     while (queue.length > 0) {
//         curNode = queue.shift() as Node;
//
//         for (let i = 0; i < adjList[curNode.id].connected.length; i++) {
//             if (!visited.includes(adjList[curNode.id].connected[i])) {
//                 queue.push(adjList[curNode.id].connected[i]);
//                 visited.push(adjList[curNode.id].connected[i]);
//                 prevNodes[adjList[curNode.id].connected[i].id] = curNode
//             }
//         }
//     }
//
//     curNode = endNode;
//     let path: Node[] = [];
//     for (let i = 0; i < visited.length; i++) {
//         path.unshift(curNode);
//         if (curNode === startNode) {
//             break;
//         }
//         curNode = prevNodes[curNode.id];
//     }
//
//     return path;
//
// }
//
// export default BreadthFirstSearch;
