import React, { useRef, useState, useEffect } from 'react';

import FloorPlanPP1 from '../assets/svgs/PP-1.svg';
import FloorPlanPP3 from '../assets/svgs/PP-3.svg';
import FloorPlanPP4 from '../assets/svgs/PP-4.svg';
import FloorPlanCH1 from '../assets/svgs/CH-1.svg';

import { Node, Edge } from 'common/src/nodes.ts';

import { drawPathOnCanvas, drawFloorPlanOnly, setPath } from '../canvas-routing.ts';
import { drawAllOnCanvas, setNodesAndEdges, editorClick, onMoveClick } from '../canvas-editor.ts';

import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import EditorSidebar from './EditorSidebar.tsx';
import Button from './Button.tsx';
import { API_ROUTES } from 'common/src/constants.ts';

interface Props {
    isEditor: boolean;
    destinationNodeID?: number;
    floor: 'PP-1' | 'PP-3' | 'PP-4' | 'CH-1';
    children?: React.ReactNode;
}

export interface ZoomState {
    resolution: number;
    imageScaling: number;
    nodeScaling: number;
}

interface PanState {
    x: number;
    y: number;
}

const Canvas: React.FC<Props> = ({ isEditor, destinationNodeID, floor, children }) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const canvasCtxRef = React.useRef<CanvasRenderingContext2D | null>(null);
    const [displayedRoute, setDisplayedRoute] = useState<Node[]>([]);
    const [nodes, setNodes] = useState<Node[]>([]);
    const [edges, setEdges] = useState<Edge[]>([]);
    const [totalNodes, setTotalNodes] = useState<number>(0);
    const [totalEdges, setTotalEdges] = useState<number>(0);

    const resolution = 2;
    const nodeScalingDullingFactor = 5;

    const [zoomState, setZoomState] = useState<ZoomState>({
        resolution: resolution,
        imageScaling: resolution,
        nodeScaling: resolution,
    });

    const [panState, setPanState] = useState<PanState>({
        x: 0,
        y: 0,
    });

    const floorPlans = {
        'PP-1': FloorPlanPP1,
        'PP-3': FloorPlanPP3,
        'PP-4': FloorPlanPP4,
        'CH-1': FloorPlanCH1,
    };

    // editor things
    const [selectedNode, setSelectedNode] = useState<Node | null>(null);
    const [movingNode, setMovingNode] = useState(false);
    const [addNode, setAddNode] = useState(false);
    const [connectingNode, setConnectingNode] = useState(false);
    const [isDirty, setIsDirty] = useState(false);

    // EDITOR PAGE: when floor is changed, retrieve new nodes and edges
    useEffect(() => {
        if (!isEditor) {
            return;
        }

        setSelectedNode(null);
        setNodesAndEdges(floor, setNodes, setEdges, setTotalNodes, setTotalEdges);
    }, [floor]);

    // EDITOR PAGE: when nodes or edges are updated, update canvas
    useEffect(() => {
        if (!isEditor) {
            return;
        }

        const canvas = canvasRef.current;
        if (canvas) {
            drawAllOnCanvas(
                canvas,
                nodes,
                edges,
                floorPlans[floor],
                zoomState,
                selectedNode == null ? null : selectedNode.node_id
            );
        }
    }, [nodes, edges, zoomState, selectedNode]);

    // MAP PAGE: when destinationNodeID is changed, retrieve new path
    useEffect(() => {
        if (isEditor) {
            return;
        }

        if (destinationNodeID == -1) {
            const canvas = canvasRef.current;
            if (canvas) {
                drawFloorPlanOnly(canvas, floorPlans[floor], zoomState);
            }
            return;
        }

        setPath(floor, destinationNodeID!, setDisplayedRoute);
    }, [destinationNodeID]);

    // MAP PAGE: when displayedRoute is changed, update canvas
    useEffect(() => {
        if (isEditor) {
            return;
        }
        const canvas = canvasRef.current;
        if (canvas) {
            drawPathOnCanvas(canvas, displayedRoute, floorPlans[floor], zoomState);
        }
    }, [displayedRoute, zoomState]);

    const handleSubmitChanges = async () => {
        console.log(nodes, edges);
        try {
            const [buildingStr, floorStr] = floor.split('-');
            const encodedBuilding = encodeURIComponent(buildingStr);

            const res1 = await fetch(
                `${API_ROUTES.NODEHANDLER}/editor/${floorStr}/${encodedBuilding}/nodes`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(nodes),
                }
            );
            const res2 = await fetch(
                `${API_ROUTES.NODEHANDLER}/editor/${floorStr}/${encodedBuilding}/edges`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(edges),
                }
            );
            if (res1.ok && res2.ok) {
                alert('Changes submitted successfully!');
                setIsDirty(false);
            } else {
                alert('Error submitting changes.');
            }
        } catch (err) {
            console.error(err);
            alert('Failed to connect to the server.');
        }
    };

    const handleCanvasClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
        if (!canvasRef.current || !isEditor || blockMouseEvents) return;

        console.log(event)

        const rect = canvasRef.current.getBoundingClientRect();
        const scaleX = 650 / rect.width;
        const scaleY = 640 / rect.height;

        const x = (event.clientX - rect.left) * scaleX;
        const y = (event.clientY - rect.top) * scaleY;

        if (addNode) {
            // const newId = Math.max(0, ...nodes.map((n) => n.node_id)) + 1;
            const newId = totalNodes + 1;

            const newNode: Node = {
                node_id: newId,
                building: floor.includes('PP') ? 'PP' : 'CH',
                floor: floor.substring(3),
                xCoord: x,
                yCoord: y,
                name: '',
                type: 'HALL',
                isDirectory: false,
            };

            setNodes([...nodes, newNode]);
            setTotalNodes(totalNodes + 1);
            setSelectedNode(newNode);
            setMovingNode(false);
            setAddNode(false);
            setIsDirty(true);

            console.log(newNode);
        } else {
            editorClick(
                event,
                nodes,
                zoomState,
                selectedNode,
                setSelectedNode,
                movingNode,
                setMovingNode,
                setNodes,
                connectingNode,
                setConnectingNode,
                edges,
                setEdges,
                totalEdges,
                setTotalEdges,
                floor.includes('PP') ? 'PP' : 'CH',
                floor.substring(3),
            );
            setIsDirty(true);
        }
    };

    const [blockMouseEvents, setBlockMouseEvents] = useState(false);

    return (
        <>
            {isEditor && (
                <div className="flex justify-end gap-2 items-start p-2 bg-white rounded-2xl m-2 z-10 fixed shadow-sm left-0 top-[calc(4em+56px)]">
                    <Button
                        variant={addNode ? 'destructive' : 'regular'}
                        onClick={() => setAddNode(!addNode)}
                        text={addNode ? 'Cancel Add Node' : 'Add Node'}
                    />
                    <Button
                        variant="suggested"
                        onClick={handleSubmitChanges}
                        text="Submit Changes"
                        disabled={!isDirty}
                    />
                </div>
            )}

            <TransformWrapper
                onZoomStop={(e) => {
                    console.log(e);
                    setZoomState({
                        ...zoomState,
                        imageScaling: e.state.scale * resolution,
                        nodeScaling:
                            (resolution * nodeScalingDullingFactor -
                                resolution +
                                e.state.scale * resolution) /
                            nodeScalingDullingFactor,
                    });
                }}
                onPanning={(e) => {
                    setBlockMouseEvents(true);
                }}
                onPanningStop={(e) => {
                    setPanState({ x: e.state.positionX, y: e.state.positionY });
                    window.setTimeout(() => {
                        setBlockMouseEvents(false);
                    }, 50)
                }}
            >
                <TransformComponent>
                    <canvas
                        ref={canvasRef}
                        height={640 * zoomState.imageScaling}
                        width={650 * zoomState.imageScaling}
                        className="h-[calc(100vh-57px)]"
                        // onClick={(event) => {
                        //     if (isEditor) {
                        //         editorClick(
                        //             event,
                        //             nodes,
                        //             zoomState,
                        //             selectedNode,
                        //             setSelectedNode,
                        //             movingNode,
                        //             setMovingNode,
                        //             setNodes
                        //         );
                        //     }
                        // }}
                        onClick={handleCanvasClick}
                    ></canvas>
                </TransformComponent>
            </TransformWrapper>
            {isEditor ? (
                <EditorSidebar
                    selectedNode={
                        selectedNode == null
                            ? null
                            : nodes.find((x) => x.node_id == selectedNode.node_id)!
                    }
                    movingNode={movingNode}
                    onMoveClick={() => onMoveClick(setMovingNode)}
                    setMovingNode={setMovingNode}
                    nodes={nodes}
                    setNodes={setNodes}
                    edges={edges}
                    setEdges={setEdges}
                    setSelectedNode={setSelectedNode}
                    connectingNode={connectingNode}
                    setConnectingNode={setConnectingNode}
                />
            ) : (
                children
            )}
        </>
    );
};

export default Canvas;
