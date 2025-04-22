import { FC, useState, useEffect } from 'react';
import { Node, Edge } from 'common/src/nodes.ts';
import H from './H.tsx';
import Button from './Button.tsx';
import Table from './Table.tsx';
import { Plus, X } from 'lucide-react';
import Input from './Input.tsx';
import Select, { SelectOption } from './Select.tsx';
import Checkbox from './Checkbox.tsx';
import { nodeTypes } from '../canvas-routing.ts';

interface Props {
    selectedNode: Node | null;
    onMoveClick: () => void;
    movingNode: boolean;
    setMovingNode: (b: boolean) => void;
    nodes: Node[];
    setNodes: (n: Node[]) => void;
    edges: Edge[];
    setEdges: (e: Edge[]) => void;
    setSelectedNode: (n: Node | null) => void;
    connectingNode: boolean;
    setConnectingNode: (b: boolean) => void;
}

const EditorSidebar: FC<Props> = ({
    selectedNode,
    onMoveClick,
    movingNode,
    setMovingNode,
    nodes,
    setNodes,
    edges,
    setEdges,
    setSelectedNode,
    connectingNode,
    setConnectingNode
}) => {
    const buildingNames = {
        PP: 'Patriot Place',
        CH: 'Chestnut Hill',
    };

    const directions = ['E', 'SE', 'S', 'SW', 'W', 'NW', 'N', 'NE', 'E'];

    function edgeDirection(n1: Node, n2: Node) {
        const xDiff = n1.xCoord - n2.xCoord;
        const yDiff = n1.yCoord - n2.yCoord;
        const angle = Math.floor(Math.atan2(yDiff, xDiff) / (Math.PI / 4) - 0.5) + 5;
        return directions[angle];
    }

    const [nodeName, setNodeName] = useState('');
    const [nodeType, setNodeType] = useState<SelectOption<string>>(nodeTypes[0]);
    const [nodeIsDirectory, setNodeIsDirectory] = useState(false);
    const [previousNodeID, setPreviousNodeID] = useState(-1);

    useEffect(() => {
        if (selectedNode == null) {
            setPreviousNodeID(-1);
            setNodeName('');
            setNodeType(nodeTypes[0]);
            setNodeIsDirectory(false);
        } else {
            if (selectedNode.node_id == previousNodeID) {
                return;
            }
            setPreviousNodeID(selectedNode.node_id)
            setNodeName(selectedNode.name ?? '');
            setNodeType(nodeTypes.find((x) => x.value == selectedNode.type) ?? nodeTypes[0]);
            setNodeIsDirectory(selectedNode.isDirectory);
        }
    }, [selectedNode])

    function updateSelectedNode(newName: string | null, newType: string | null, newIsDirectory: boolean | null) {
        if (newName != null) {
            setNodes([...nodes.filter((n) => n.node_id != selectedNode!.node_id),
            {...selectedNode!, name: newName}])
        } else if (newType != null) {
            setNodes([...nodes.filter((n) => n.node_id != selectedNode!.node_id),
            {...selectedNode!, type: newType}])
        } else if (newIsDirectory != null) {
            setNodes([...nodes.filter((n) => n.node_id != selectedNode!.node_id),
            {...selectedNode!, isDirectory: newIsDirectory}])
        }

        //setNodes([...nodes.filter((n) => n.node_id != selectedNode!.node_id),
        //    {...selectedNode!, name: nodeName, type: nodeType.value, isDirectory: nodeIsDirectory}])
    }

    return (
        <div className="flex p-4 flex-col absolute overflow-auto right-0 top-[57px] max-w-[calc((100vw-591px-2em)/2)] m-2 max-h-[calc(100vh-57px-1em)] bg-white shadow-sm rounded-2xl">
            <div className='flex justify-between items-center'>
                <H
                    variant={5}
                    text={selectedNode == null ? 'No node selected' : `Node #${selectedNode.node_id}`}
                />
                {selectedNode &&
                <Button
                    type="button"
                    variant="destructive"
                    text="Delete Node"
                    icon={<X />}
                    onClick={() => {
                        if (window.confirm('Are you sure you want to delete this node?')) {
                            setEdges(
                                edges.filter(
                                    (e) =>
                                        e.startNodeID !== selectedNode.node_id &&
                                        e.endNodeID !== selectedNode.node_id
                                )
                            );
                            setNodes(nodes.filter((n) => n.node_id !== selectedNode.node_id));
                            setSelectedNode(null);
                        }
                    }}
                />}
            </div>
            {selectedNode != null && (
                <>
                    <p className="text-gray-400">
                        Building: {buildingNames[selectedNode.building as 'PP' | 'CH']}
                    </p>
                    <p className="text-gray-400">Floor: {selectedNode.floor}</p>
                    <div className='flex items-center my-1'>
                        <label>Name:&nbsp;</label>
                        <Input type='text' value={nodeName} onChange={(event) => {
                            setNodeName(event.target.value);
                            updateSelectedNode(event.target.value, null, null);
                        }} />
                    </div>
                    <div className='flex items-center my-1'>
                        <label>Type:&nbsp;</label>
                        <Select options={nodeTypes.filter((t) => (
                            !t.unique
                            || (!nodes.find((n) => n.floor == selectedNode.floor
                                && n.building == selectedNode.building
                                && n.type == t.value))
                            || selectedNode.type == t.value
                        ))} // use filter for uniqueness constraints later
                                selected={nodeType}
                                setSelected={(s: SelectOption<string>) => {
                                    updateSelectedNode(null, s.value, null);
                                    setNodeType(s);
                                }}/>
                    </div>
                    <div className='flex items-center my-1'>
                        <Checkbox checked={nodeIsDirectory} onChange={(b: boolean) => {
                            console.log(b);
                            setNodeIsDirectory(b);
                            updateSelectedNode(null, null, b);
                        }} />
                        <label>&nbsp;Add to directory</label>
                    </div>
                    <div className="flex gap-4 items-center">
                        <p>
                            Position: ({Math.floor(selectedNode.xCoord)},{' '}
                            {Math.floor(selectedNode.yCoord)})
                        </p>
                        {movingNode ? (
                            <Button
                                type="button"
                                variant="flat"
                                text="Moving..."
                                onClick={() => setMovingNode(false)}
                            />
                        ) : (
                            <Button
                                type="button"
                                variant="regular"
                                text="Move"
                                onClick={onMoveClick}
                            />
                        )}
                    </div>
                    <H variant={6} text="Edges" />
                    {edges.some((e) =>
                        [e.startNodeID, e.endNodeID].includes(selectedNode.node_id)
                    ) ? (
                        <div className="overflow-auto">
                            <Table
                                headers={['ID', 'Neighbor', 'Outgoing Direction']}
                                className='[&_thead]:sticky [&_thead]:top-0 [&_thead]:bg-white'
                                elements={edges
                                    .filter((e) =>
                                        [e.startNodeID, e.endNodeID].includes(selectedNode.node_id)
                                    )
                                    .map((e) => [
                                        e.edge_id.toString(),
                                        [e.startNodeID, e.endNodeID]
                                            .find((x) => x != selectedNode.node_id)!
                                            .toString(),
                                        edgeDirection(
                                            nodes.find(
                                                (x) =>
                                                    x.node_id ==
                                                    [e.startNodeID, e.endNodeID].find(
                                                        (x) => x == selectedNode.node_id
                                                    )!
                                            )!,
                                            nodes.find(
                                                (x) =>
                                                    x.node_id ==
                                                    [e.startNodeID, e.endNodeID].find(
                                                        (x) => x != selectedNode.node_id
                                                    )!
                                            )!
                                        ),
                                    ])}
                                onDelete={(x) => {
                                    setEdges(edges.filter((e) => e.edge_id.toString() != x));
                                    console.log(x);
                                }}
                            />
                        </div>
                    ) : (
                        <p className="text-center text-gray-600">This node has no edges.</p>
                    )}
                    <div className="p-2 m-auto">
                        {connectingNode
                        ? <Button
                                type="button"
                                variant="flat"
                                text="Choose other node..."
                                onClick={onMoveClick}
                            />
                        : <Button
                            type="button"
                            variant="regular"
                            text="Add edge"
                            icon={<Plus />}
                            onClick={() => {
                                setConnectingNode(true);
                            }}
                        />}
                    </div>
                </>
            )}
        </div>
    );
};

export default EditorSidebar;
