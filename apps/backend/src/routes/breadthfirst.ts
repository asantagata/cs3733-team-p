import Node from './node.ts';
import PathMethod from './pathmethod.ts';
import AdjacencyList from './adjacencylist.ts';

class BreadthFirst implements PathMethod {
    searchMethod(startNode: Node, endNode: Node, adjList: AdjacencyList): Node[] {
        if (startNode === endNode) {
            return [startNode];
        }

        let visited: Node[] = [startNode];
        let queue: Node[] = [startNode];
        let curNode: Node;
        let prevNodes: Map<Node, Node> = new Map<Node, Node>();
        loop: while (queue.length > 0) {
            curNode = queue.shift() as Node;

            for (let i = 0; i < adjList.connections.get(curNode)!.length; i++) {
                const curNeighbor: Node = adjList.connections.get(curNode)![i].node;
                if (!visited.includes(curNeighbor)) {
                    queue.push(curNeighbor);
                    visited.push(curNeighbor);
                    prevNodes.set(curNeighbor, curNode);
                    if (curNeighbor.node_id == endNode.node_id) {
                        break loop;
                    }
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
            curNode = prevNodes.get(curNode)!;
        }

        return path;
    }
}

export default BreadthFirst;
