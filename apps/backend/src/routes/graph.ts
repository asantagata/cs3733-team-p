import Node from './node.ts';
import Edge from './edge.ts';
import PathMethod from './pathmethod.ts';
import BreadthFirst from './breadthfirst.ts';
import AdjacencyList from './adjacencylist.ts';
import prismaClient from '../bin/prisma-client.ts';

class Graph {
    public pathMethod: PathMethod;
    public nodes: Node[] = [];
    public edges: Edge[] = [];
    public adjList: AdjacencyList | null = null;

    constructor() {
        this.pathMethod = new BreadthFirst();
        this.genAdjList();
    }

    async genAdjList(): Promise<void> {
        this.nodes = await prismaClient.node.findMany();
        this.edges = await prismaClient.edge.findMany();
        this.adjList = new AdjacencyList(this.nodes, this.edges);
    }

    setPathMethod(newPathMethod: PathMethod): void {
        this.pathMethod = newPathMethod;
    }

    performMethod(startNode: Node, endNode: Node): Node[] {
        if (this.pathMethod == null) {
            return [];
        } else {
            return this.pathMethod.searchMethod(startNode, endNode, this.adjList!);
        }
    }
}

export default Graph;
