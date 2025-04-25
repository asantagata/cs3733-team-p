import { Edge, Node } from 'common/src/nodes.ts';
import { ZoomState } from './components/Canvas.tsx';
import { drawingSettings, nodeTypes } from './canvas-routing.ts';
import { API_ROUTES } from 'common/src/constants.ts';
import axios from 'axios';

function drawAll(
    nodes: Node[],
    edges: Edge[],
    ctx: CanvasRenderingContext2D,
    zoomState: ZoomState,
    selectedNodeID: number | null
) {
    ctx.lineWidth = drawingSettings.edgeWidth * zoomState.nodeScaling;
    ctx.strokeStyle = drawingSettings.edgeColor;
    ctx.beginPath();

    for (const edge of edges) {
        // draw edges
        const startNode = nodes.find((x) => x.node_id == edge.startNodeID)!;
        const endNode = nodes.find((x) => x.node_id == edge.endNodeID)!;

        ctx.moveTo(
            startNode.xCoord * zoomState.imageScaling,
            startNode.yCoord * zoomState.imageScaling
        );
        ctx.lineTo(
            endNode.xCoord * zoomState.imageScaling,
            endNode.yCoord * zoomState.imageScaling
        );
        ctx.stroke();
    }

    for (const node of nodes) {
        const color = nodeTypes.find((x) => x.value == node.type)!.color;

        ctx.strokeStyle = color;
        ctx.fillStyle = color;

        ctx.beginPath();
        ctx.arc(
            node.xCoord * zoomState.imageScaling,
            node.yCoord * zoomState.imageScaling,
            drawingSettings.nodeRadius * zoomState.nodeScaling,
            0,
            2 * Math.PI
        );
        ctx.fill();
        ctx.stroke();
    }

    if (selectedNodeID != null) {
        const selectedNode = nodes.find((x) => x.node_id == selectedNodeID);
        const color = nodeTypes.find((x) => x.value == selectedNode!.type)!.color;

        ctx.strokeStyle = color;
        ctx.fillStyle = color;

        ctx.beginPath();
        ctx.arc(
            selectedNode!.xCoord * zoomState.imageScaling,
            selectedNode!.yCoord * zoomState.imageScaling,
            (drawingSettings.nodeRadius + drawingSettings.edgeWidth + 2) * zoomState.nodeScaling,
            0,
            2 * Math.PI
        );
        ctx.stroke();
    }
}

export function drawAllOnCanvas(
    canvas: HTMLCanvasElement,
    nodes: Node[],
    edges: Edge[],
    floorPlan: string,
    zoomState: ZoomState,
    selectedNodeID: number | null
) {
    const ctx = canvas.getContext('2d');
    if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const image = new Image();
        image.src = floorPlan;
        image.onload = () => {
            ctx.drawImage(image, 0, 0, 640 * zoomState.imageScaling, 640 * zoomState.imageScaling);
            drawAll(nodes, edges, ctx, zoomState, selectedNodeID);
        };
    }
}

export const setNodesAndEdges = async (
    floor: string,
    setNodes: (n: Node[]) => void,
    setEdges: (e: Edge[]) => void,
    setTotalNodes: (n: number) => void,
    setTotalEdges: (n: number) => void
) => {
    // In the future, adding floor into the search algo requires changing param '-1'
    console.log('got new floor ' + floor);
    await axios
        .get(`${API_ROUTES.NODEHANDLER}/editor/${floor}/-1/-1`, {
            headers: {
                'Content-Type': 'application/json',
            },
        })
        .then((response) => {
            console.log(response.data);
            setNodes(response.data.nodes);
            setEdges(response.data.edges.filter((e: Edge) => e.floor != undefined));
            setTotalNodes(response.data.nNodes);
            setTotalEdges(response.data.nEdges);
        });
};

export function editorClick(
    event: React.MouseEvent,
    nodes: Node[],
    zoomState: ZoomState,
    selectedNode: Node | null,
    setSelectedNode: (n: Node | null) => void,
    setNodes: (n: Node[]) => void,
    connectingNode: boolean,
    setConnectingNode: (b: boolean) => void,
    edges: Edge[],
    setEdges: (e: Edge[]) => void,
    totalEdges: number,
    setTotalEdges: (n: number) => void,
    building: string,
    floor: string,
    draggingNode: boolean,
    setDraggingNode: (b: boolean) => void
) {
    if (event.target instanceof HTMLElement) {
        const element: HTMLElement = event.target;
        const rect = element.getBoundingClientRect();
        const scaleX = 650 / rect.width; // relationship bitmap vs. element for x
        const scaleY = 640 / rect.height; // relationship bitmap vs. element for y

        const x = (event.clientX - rect.left) * scaleX;
        const y = (event.clientY - rect.top) * scaleY;

        if (draggingNode && selectedNode) {
            setNodes([
                ...nodes.filter((n) => n.node_id != selectedNode!.node_id),
                { ...selectedNode!, xCoord: x, yCoord: y },
            ]);
            setSelectedNode({ ...selectedNode!, xCoord: x, yCoord: y });
            setDraggingNode(false);
            return;
        }

            const absDiff = (a: number, b: number) => Math.abs(a - b);

            let newSelectedNode: Node | null = null;

            const unscaledThreshold = drawingSettings.nodeRadius * zoomState.nodeScaling * 10; // increase this number to change the radius of click threshold
            const threshold =
                (unscaledThreshold * 2 + unscaledThreshold / zoomState.imageScaling) / 3;
            const scaledThreshold = threshold / zoomState.imageScaling;

            for (const n of nodes) {
                if (
                    absDiff(x, n.xCoord) < scaledThreshold &&
                    absDiff(y, n.yCoord) < scaledThreshold
                ) {
                    if (newSelectedNode == null) {
                        newSelectedNode = n;
                    } else {
                        // using manhattan norm for simplicity. worry not.
                        const oldDist =
                            absDiff(x, newSelectedNode.xCoord) + absDiff(y, newSelectedNode.yCoord);
                        const newDist = absDiff(x, n.xCoord) + absDiff(y, n.yCoord);
                        if (newDist < oldDist) {
                            // if new closer than old
                            newSelectedNode = n;
                        }
                    }
                }
            }

            console.log(newSelectedNode);

            if (connectingNode && newSelectedNode == null) {
                setConnectingNode(false);
                return;
            }

            if (connectingNode && newSelectedNode && selectedNode) {
                if (newSelectedNode.node_id === selectedNode.node_id) {
                    alert('Cannot create an edge between a node and itself.');
                    setConnectingNode(false);
                    return;
                }
                if (
                    !edges.find(
                        (x) =>
                            [x.startNodeID, x.endNodeID].includes(selectedNode.node_id) &&
                            [x.startNodeID, x.endNodeID].includes(newSelectedNode.node_id)
                    )
                ) {
                    setEdges([
                        ...edges,
                        {
                            edge_id: totalEdges + 1,
                            floor: floor,
                            building: building,
                            startNodeID: selectedNode.node_id,
                            endNodeID: newSelectedNode.node_id,
                        },
                    ]);
                    setTotalEdges(totalEdges + 1);
                    //setConnectingNode(false);
                }
                setConnectingNode(false);
                return;
            }

            setSelectedNode(newSelectedNode);

    }
}

export const handleCanvasMouseDown = (
    event: React.MouseEvent<HTMLCanvasElement>,
    selectedNode: Node | null,
    zoomState: ZoomState,
    setDraggingNode: (b: boolean) => void
) => {
    if (selectedNode == null || !(event.target instanceof HTMLElement)) {return;}
    const element: HTMLElement = event.target;
    const rect = element.getBoundingClientRect();
    const scaleX = 650 / rect.width; // relationship bitmap vs. element for x
    const scaleY = 640 / rect.height; // relationship bitmap vs. element for y

    const x = (event.clientX - rect.left) * scaleX;
    const y = (event.clientY - rect.top) * scaleY;
    console.log(event);
    const absDiff = (a: number, b: number) => Math.abs(a - b);
    const unscaledThreshold = drawingSettings.nodeRadius * zoomState.nodeScaling * 10; // increase this number to change the radius of click threshold
    const threshold =
        (unscaledThreshold * 2 + unscaledThreshold / zoomState.imageScaling) / 3;
    const scaledThreshold = threshold / zoomState.imageScaling;

    if (absDiff(x, selectedNode.xCoord) < scaledThreshold
        && absDiff(y, selectedNode.yCoord) < scaledThreshold) {
        console.log("HAPPENING");
        setDraggingNode(true);
    }
}

export const updateDraggingNode = (
    event: React.MouseEvent<HTMLCanvasElement>,
    nodes: Node[],
    setNodes: (n: Node[]) => void,
    selectedNode: Node | null,
    setSelectedNode: (n: Node) => void
) => {
    if (event.target instanceof HTMLElement) {
        const element: HTMLElement = event.target;
        const rect = element.getBoundingClientRect();
        const scaleX = 650 / rect.width; // relationship bitmap vs. element for x
        const scaleY = 640 / rect.height; // relationship bitmap vs. element for y

        const x = (event.clientX - rect.left) * scaleX;
        const y = (event.clientY - rect.top) * scaleY;

        setNodes([
            ...nodes.filter((n) => n.node_id != selectedNode!.node_id),
            {...selectedNode!, xCoord: x, yCoord: y},
        ]);
        setSelectedNode({...selectedNode!, xCoord: x, yCoord: y});
    }
}
