import Node from './node.ts';
import AdjacencyList from './adjacencylist.ts';

abstract class PathMethod {
    abstract searchMethod(startNode: Node, endNode: Node, adjList: AdjacencyList): Node[];
}

export default PathMethod;
