import { Node, Connection } from './nodes.ts'

function BreadthFirstSearch(startNode: Node, endNode: Node, adjList: Connection[]) {
    if (startNode === endNode) {
        return [startNode];
    }

    let visited: Node[] = [startNode];
    let queue: Node[] = [startNode];
    let curNode: Node;
    let prevNodes: Node[] = new Array<Node>(adjList.length);
    prevNodes[0] = startNode;
    loop: while (queue.length > 0) {
        curNode = queue.shift() as Node;

        for (let i = 0; i < adjList[curNode.node_id - 1].connected.length; i++) {
            const curNeighbor = adjList[curNode.node_id - 1].connected[i];
            if (!visited.includes(curNeighbor)) {
                queue.push(curNeighbor);
                visited.push(curNeighbor);
                prevNodes[curNeighbor.node_id - 1] = curNode;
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
        curNode = prevNodes[curNode.node_id - 1];
    }

    return path;
}

export default BreadthFirstSearch;
