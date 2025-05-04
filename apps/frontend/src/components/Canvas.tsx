import React, { useRef, useState, useEffect } from 'react';

import { Node, Edge } from 'common/src/nodes.ts';

import {
    drawPathOnCanvas,
    drawFloorPlanOnly,
    setPath,
    drawingSettings,
} from '../canvas-routing.ts';
import {
    drawAllOnCanvas,
    setNodesAndEdges,
    editorClick,
    handleCanvasMouseDown,
    updateDraggingNode,
} from '../canvas-editor.ts';

import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import EditorSidebar from './EditorSidebar.tsx';
import Button from './Button.tsx';
import { API_ROUTES } from 'common/src/constants.ts';

import { BuildingFloorAbbr, buildingFloors } from '../buildings.ts';
import Notification from './Notification.tsx';
import { Step } from '../directions.ts';
import Card from './Card.tsx';

interface Props {
    isEditor: boolean;
    destinationNodeID?: number;
    floor: BuildingFloorAbbr;
    children?: React.ReactNode;
    getPath?: (
        path: Node[],
        setPath: (path: Step[]) => void,
        finalNode: Node,
        useMeters: boolean
    ) => void;
    setDisplayedPath?: (path: Step[]) => void;
    totalFinalNode?: Node;
    useMeters?: boolean;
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

const Canvas: React.FC<Props> = ({
    isEditor,
    destinationNodeID,
    floor,
    children,
    getPath,
    setDisplayedPath,
    totalFinalNode,
    useMeters,
}) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const canvasCtxRef = React.useRef<CanvasRenderingContext2D | null>(null);
    const [displayedRoute, setDisplayedRoute] = useState<Node[]>([]);
    const [nodes, setNodes] = useState<Node[]>([]);
    const [edges, setEdges] = useState<Edge[]>([]);
    const [totalNodes, setTotalNodes] = useState<number>(0);
    const [totalEdges, setTotalEdges] = useState<number>(0);

    const resolution = 2;
    const nodeScalingDullingFactor = 5;

    const [notifMessage, setNotifMessage] = useState('');
    const [notifVariant, setNotifVariant] = useState<'success' | 'failure' | 'warning'>('success');
    const [displayNotif, setDisplayNotif] = useState(false);
    const [clicksAllowed, setClicksAllowed] = useState(true);
    const [draggingNode, setDraggingNode] = useState(false);

    function displayNotification(successful: boolean, message: string) {
        console.log(successful, message);
        setDisplayNotif(true);
        setNotifVariant(successful ? 'success' : 'failure');
        setNotifMessage(message);
        window.setTimeout(() => {
            setDisplayNotif(false);
        }, 1500);
    }

    const [zoomState, setZoomState] = useState<ZoomState>({
        resolution: resolution,
        imageScaling: resolution,
        nodeScaling: resolution,
    });

    const [panState, setPanState] = useState<PanState>({
        x: 0,
        y: 0,
    });

    // editor things
    const [selectedNode, setSelectedNode] = useState<Node | null>(null);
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
                buildingFloors.find((x) => x.abbr == floor)!.svg,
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
                drawFloorPlanOnly(
                    canvas,
                    buildingFloors.find((x) => x.abbr == floor)!.svg,
                    zoomState
                );
            }
            return;
        }

        setPath(floor, destinationNodeID!, setDisplayedRoute);
    }, [destinationNodeID]);

    // MAP PAGE: when displayedRoute is changed, update canvas
    useEffect(() => {
        if (isEditor || !getPath) {
            return;
        }
        getPath(displayedRoute, setDisplayedPath!, totalFinalNode!, useMeters!);
        const canvas = canvasRef.current;
        if (canvas) {
            drawPathOnCanvas(
                canvas,
                displayedRoute,
                buildingFloors.find((x) => x.abbr == floor)!.svg,
                zoomState
            );
        }
    }, [displayedRoute, zoomState]);

    useEffect(() => {
        if (destinationNodeID != -1) setPath(floor, destinationNodeID!, setDisplayedRoute);
    }, [useMeters]);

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
                displayNotification(true, 'Changes submitted successfully!');
                setIsDirty(false);
            } else {
                displayNotification(false, 'Error submitting changes.');
            }
        } catch (err) {
            console.error(err);
            displayNotification(false, 'Failed to connect to the server.');
        }
    };

    const handleCanvasClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
        if (!canvasRef.current || !isEditor || blockMouseEvents || !clicksAllowed) return;
        setClicksAllowed(false);
        window.setTimeout(() => {
            setClicksAllowed(true);
        }, 500);

        console.log(event);

        const rect = canvasRef.current.getBoundingClientRect();
        const scaleX = 650 / rect.width;
        const scaleY = 640 / rect.height;

        const x = (event.clientX - rect.left) * scaleX;
        const y = (event.clientY - rect.top) * scaleY;

        if (addNode) {
            // const newId = Math.max(0, ...nodes.map((n) => n.node_id)) + 1;
            const newId = totalNodes + 1;

            const selectedBF = buildingFloors.find((x) => x.abbr == floor)!;

            const newNode: Node = {
                node_id: newId,
                building: selectedBF.buildingAbbr,
                floor: selectedBF.floor,
                xCoord: x,
                yCoord: y,
                name: '',
                type: 'HALL',
                isDirectory: false,
            };

            console.log(newNode);

            setNodes([...nodes, newNode]);
            setTotalNodes(totalNodes + 1);
            setSelectedNode(newNode);
            setAddNode(false);
            setIsDirty(true);
        } else {
            editorClick(
                event,
                nodes,
                zoomState,
                selectedNode,
                setSelectedNode,
                setNodes,
                connectingNode,
                setConnectingNode,
                edges,
                setEdges,
                totalEdges,
                setTotalEdges,
                buildingFloors.find((x) => x.abbr == floor)!.buildingAbbr,
                buildingFloors.find((x) => x.abbr == floor)!.floor,
                draggingNode,
                setDraggingNode
            );
            setIsDirty(true);
        }
    };

    const [blockMouseEvents, setBlockMouseEvents] = useState(false);

    return (
        <>
            {isEditor && (
                <Card className="flex justify-end gap-2 items-start p-2 m-4 z-10 fixed left-0 top-[calc(4em+56px)]">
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
                </Card>
            )}

            {displayNotif && <Notification message={notifMessage} variant={notifVariant} />}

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
                    }, 50);
                }}
                disabled={!clicksAllowed || draggingNode}
            >
                <TransformComponent>
                    <canvas
                        ref={canvasRef}
                        height={640 * zoomState.imageScaling}
                        width={650 * zoomState.imageScaling}
                        className="h-[calc(100vh-57px)]"
                        onClick={handleCanvasClick}
                        onMouseDown={(e) => {
                            if (isEditor) {
                                handleCanvasMouseDown(e, selectedNode, zoomState, setDraggingNode);
                            }
                        }}
                        onMouseMove={(event) => {
                            if (draggingNode) {
                                updateDraggingNode(
                                    event,
                                    nodes,
                                    setNodes,
                                    selectedNode,
                                    setSelectedNode
                                );
                            }
                        }}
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
