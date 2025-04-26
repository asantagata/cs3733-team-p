import { Node } from 'common/src/nodes.ts';
import AdjacencyList from './adjacencylist.ts';
import PathMethod from './pathmethod.ts';

class DepthFirst implements PathMethod {
    searchMethod(startNode: Node, endNode: Node, adjList: AdjacencyList): Node[] {
        function DFS(curNode: Node, endNode: Node, visited: Node[], path: Node[]): Node[] {
            const empty: Node[] = [];

            if (curNode.node_id === endNode.node_id) {
                visited.push(curNode);
                return [...path, curNode];
            }

            if (!visited.includes(curNode)) {
                visited.push(curNode);
                for (let i = 0; i < adjList.connections.get(curNode)!.length; i++) {
                    let newPath = DFS(adjList.connections.get(curNode)![i].node, endNode, visited, [
                        ...path,
                        curNode,
                    ]);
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
}

export default DepthFirst;
