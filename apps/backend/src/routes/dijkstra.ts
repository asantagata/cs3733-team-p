import Adjacencylist from './adjacencylist.ts';
import PathMethod from './pathmethod.ts';
import Node from './node.ts';

class Dijkstra implements PathMethod {
    searchMethod(startNode: Node, endNode: Node, adjList: Adjacencylist) {
        let unvisited: Node[] = adjList.connections.keys().toArray();
        let distances: Map<Node, number> = new Map();
        let previous: Map<Node, Node> = new Map();

        for (let i = 0; i < unvisited.length; i++) {
            distances.set(unvisited[i], Infinity);
        }
        distances.set(startNode, 0);
        previous.set(startNode, startNode);

        while (unvisited.length > 0) {
            let curNode: Node = unvisited[0];
            for (let i = 1; i < unvisited.length; i++) {
                if (distances.get(curNode)! > distances.get(unvisited[i])!) {
                    curNode = unvisited[i];
                }
            }

            if (distances.get(curNode) === Infinity || curNode == endNode) {
                break;
            }

            const curAdj: { node: Node; distance: number }[] = adjList.connections.get(curNode)!;
            for (let i = 0; i < curAdj.length; i++) {
                if (unvisited.includes(curAdj[i].node)) {
                    const curDistance = curAdj[i].distance + distances.get(curNode)!;
                    if (curDistance < distances.get(curAdj[i].node)!) {
                        distances.set(curAdj[i].node, curDistance);
                        previous.set(curAdj[i].node, curNode);
                    }
                }
            }

            unvisited = unvisited.filter((x) => x !== curNode);
        }

        let path: Node[] = [];
        let curNode: Node = endNode;
        while (1) {
            path.unshift(curNode);
            let newCur: Node = previous.get(curNode)!;
            if (newCur === curNode) {
                break;
            }
            curNode = newCur;
        }
        console.log(path);
        return path;
    }
}

export default Dijkstra;
