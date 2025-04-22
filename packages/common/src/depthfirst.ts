import {Node} from './nodes.ts'
import AdjacencyList from '../../../apps/backend/src/routes/adjacencylist.ts';

function DepthFirstSearchStart(startNode: Node, endNode: Node, adjList: AdjacencyList):Node[] {

    function DFS(curNode: Node, endNode: Node, visited: Node[], path: Node[]): Node[] {
        const empty: Node[] = [];

        if (curNode.node_id === endNode.node_id) {
            visited.push(curNode);
            return [...path, curNode];
        }

        if (!visited.includes(curNode)) {
            visited.push(curNode);
            for (let i = 0; i < adjList.connections.get(curNode)!.length; i++) {
                let newPath = DFS(adjList.connections.get(curNode)![i], endNode, visited, [...path, curNode])
                if (newPath.length != 0) {
                    return newPath;
                }
            }
        }
        return empty;
    }


    if (startNode === endNode) {
        return [startNode];
    }

    let visited: Node[] = [];
    let path: Node[] = [];

    return DFS(startNode, endNode, visited, path);


}

export default DepthFirstSearchStart;


