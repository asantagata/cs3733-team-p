import { FC } from 'react'
import { Node, Edge } from 'common/src/nodes.ts';
import H from './H.tsx';
import Button from './Button.tsx';
import Table from './Table.tsx';
import { Plus } from 'lucide-react';

interface Props {
    selectedNode: Node | null,
    onMoveClick: () => void,
    movingNode: boolean,
    setMovingNode: (b: boolean) => void,
    nodes: Node[],
    setNodes: (n: Node[]) => void,
    edges: Edge[],
    setEdges: (e: Edge[]) => void
}

const EditorSidebar: FC<Props> = ({selectedNode, onMoveClick, movingNode, setMovingNode, nodes, setNodes, edges, setEdges}) => {
    const buildingNames = {
        'PP': 'Patriot Place',
        'CH': 'Chestnut Hill'
    }

    const directions = ["W", "SW", "S", "SE", "E", "NE", "N", "NW", "W"]

    function edgeDirection(n1: Node, n2: Node) {
        const xDiff = n1.xCoord - n2.xCoord;
        const yDiff = n1.yCoord - n2.yCoord;
        const angle = Math.floor(Math.atan2(yDiff, xDiff) / (Math.PI / 4) - 0.5) + 5;
        //const eighth = angle
        return directions[angle];
    }

    return (<div className="flex p-4 flex-col absolute overflow-auto right-0 top-[57px] max-w-[calc((100vw-591px-8em)/2)] m-4 max-h-[calc(100vh-89px)] bg-white shadow-sm rounded-2xl">
        <H variant={5} text={selectedNode == null ? 'No node selected' : `Node #${selectedNode.node_id}`} />
        {selectedNode != null && <>
            <p className='text-gray-400'>Building: {buildingNames[selectedNode.building as 'PP' | 'CH']}</p>
            <p className='text-gray-400'>Floor: {selectedNode.floor}</p>
            <div className='flex gap-4 items-center'>
                <p>Position: ({Math.floor(selectedNode.xCoord)}, {Math.floor(selectedNode.yCoord)})</p>
                {movingNode
                    ? <Button type='button' variant='flat' text='Moving' onClick={() => setMovingNode(false)} />
                    : <Button type='button' variant='regular' text='Move' onClick={onMoveClick} />}
            </div>
            <H variant={6} text='Edges' />
            {edges.some((e) => [e.startNodeID, e.endNodeID].includes(selectedNode.node_id))
            ? <div className='overflow-auto'>
                <Table headers={['ID', 'Neighbor', 'Outgoing Direction']} elements={
                    edges.filter((e) => [e.startNodeID, e.endNodeID].includes(selectedNode.node_id))
                        .map((e) => [
                        e.edge_id.toString(),
                        [e.startNodeID, e.endNodeID].find((x) => x != selectedNode.node_id)!.toString(),
                        edgeDirection(nodes.find((x) => x.node_id == [e.startNodeID, e.endNodeID].find((x) => x == selectedNode.node_id)!)!,
                            nodes.find((x) => x.node_id == [e.startNodeID, e.endNodeID].find((x) => x != selectedNode.node_id)!)!)
                    ])
                } onDelete={(x) => {
                    setEdges(edges.filter((e) => e.edge_id.toString() != x))
                    console.log(x)
                }} />
            </div>
            : <p className='text-center text-gray-600'>This node has no edges.</p>}
            <div className='p-2 m-auto'>
                <Button type='button'
                        variant='regular'
                        text='Add edge'
                        icon={<Plus />}
                        onClick={() => alert("that button does nothing right now")} />
            </div>
        </>}
    </div>)
}

export default EditorSidebar;
