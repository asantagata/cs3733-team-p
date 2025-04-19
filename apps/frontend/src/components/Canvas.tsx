import React, { useRef, useState, useEffect } from 'react';

import FloorPlanPP1 from '../assets/svgs/PP-1.svg';
import FloorPlanPP3 from '../assets/svgs/PP-3.svg';
import FloorPlanPP4 from '../assets/svgs/PP-4.svg';
import FloorPlanCH1 from '../assets/svgs/CH-1.svg';

import { Node, Edge } from 'common/src/nodes.ts';
import { API_ROUTES } from 'common/src/constants.ts';
import axios from 'axios';

interface Props {
    isEditor: boolean;
    destinationNodeID?: number;
    floor: 'PP-1' | 'PP-3' | 'PP-4' | 'CH-1';
    children?: React.ReactNode;
}

const Canvas: React.FC<Props> = ({ isEditor, destinationNodeID, floor, children }) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const canvasCtxRef = React.useRef<CanvasRenderingContext2D | null>(null);
    const resolution = 2;
    const [displayedRoute, setDisplayedRoute] = useState([]);
    const [nodes, setNodes] = useState([]);
    const [edges, setEdges] = useState([]);
    const nodeColor = '#2b7fff';
    const edgeColor = '#72a4ed';
    const destinationColor = '#2b7fff';
    const nodeRadius = 2;
    const edgeWidth = 3;

    const floorPlans = {
        'PP-1': FloorPlanPP1,
        'PP-3': FloorPlanPP3,
        'PP-4': FloorPlanPP4,
        'CH-1': FloorPlanCH1,
    };

    const startNodeIDs = {
        'PP-1': 1,
        'PP-3': 25,
        'PP-4': 19,
        'CH-1': 29,
    }



    function drawPath(myRoute: Node[], ctx: CanvasRenderingContext2D) {
        if (myRoute.length > 0) {
            ctx.lineWidth = edgeWidth * resolution;
            ctx.strokeStyle = edgeColor;
            ctx.beginPath();
            ctx.moveTo(myRoute[0].xCoord * resolution, myRoute[0].yCoord * resolution);
            for (let i = 1; i < myRoute.length; i++) {
                // draw edges
                ctx.lineTo(myRoute[i].xCoord * resolution, myRoute[i].yCoord * resolution);
                ctx.stroke();

                ctx.moveTo(myRoute[i].xCoord * resolution, myRoute[i].yCoord * resolution);
            }
            ctx.strokeStyle = nodeColor;
            ctx.fillStyle = nodeColor;
            for (let i = 0; i < myRoute.length; i++) {
                // draw nodes
                ctx.beginPath();
                ctx.arc(
                    myRoute[i].xCoord * resolution,
                    myRoute[i].yCoord * resolution,
                    nodeRadius * resolution,
                    0,
                    2 * Math.PI
                );
                ctx.fill();
                ctx.stroke();
            }
            ctx.strokeStyle = destinationColor;
            const lastNode = myRoute[myRoute.length - 1];
            ctx.beginPath();
            ctx.arc(
                lastNode.xCoord * resolution,
                lastNode.yCoord * resolution,
                (nodeRadius + edgeWidth + 2) * resolution,
                0,
                2 * Math.PI
             )
            ctx.stroke();
            ctx.strokeStyle = edgeColor;
            for (let i = 1; i < myRoute.length; i++) {
                arrow(ctx, myRoute[i-1].xCoord * resolution, myRoute[i].xCoord * resolution, myRoute[i-1].yCoord * resolution, myRoute[i].yCoord * resolution);
            }
        }
    }

    function drawAll(nodes: Node[], edges: Edge[], ctx: CanvasRenderingContext2D) {
        ctx.lineWidth = edgeWidth * resolution;
        ctx.strokeStyle = edgeColor;
        ctx.beginPath();

        for (const edge of edges) {
            // draw edges
            const startNode = nodes.find((x) => x.node_id == edge.startNodeID)!;
            const endNode = nodes.find((x) => x.node_id == edge.endNodeID)!;

            ctx.moveTo(startNode.xCoord * resolution, startNode.yCoord * resolution);
            ctx.lineTo(endNode.xCoord * resolution, endNode.yCoord * resolution);
            ctx.stroke();
        }

        ctx.strokeStyle = nodeColor;
        ctx.fillStyle = nodeColor;
        for (const node of nodes) {
            ctx.beginPath();
            ctx.arc(
                node.xCoord * resolution,
                node.yCoord * resolution,
                nodeRadius * resolution,
                0,
                2 * Math.PI
            );
            ctx.fill();
            ctx.stroke();
        }
    }

    function arrow(ctx: CanvasRenderingContext2D, fromX: number, toX: number, fromY: number, toY: number) {
        const headLength = 16;
        const dx = toX - fromX;
        const dy = toY - fromY;
        const angle = Math.atan2(dy, dx);
        ctx.fillStyle = edgeColor;
        ctx.beginPath();
        ctx.moveTo(toX, toY);
        ctx.lineTo(toX - headLength * Math.cos(angle-Math.PI / 6), toY - headLength * Math.sin(angle - Math.PI / 6));
        ctx.lineTo(toX - headLength * Math.cos(angle + Math.PI / 6), toY - headLength * Math.sin(angle + Math.PI / 6));
        ctx.lineTo(toX, toY);
        ctx.lineTo(toX - headLength * Math.cos(angle - Math.PI / 6), toY - headLength * Math.sin(angle - Math.PI / 6));
        ctx.stroke();
        ctx.fill();
    }

    useEffect(() => {
        // NODE/EDGE DRAWING FOR EDITOR
        if (!isEditor) {
            return;
        }

        const getNodesAndEdges = async () => {
            // In the future, adding floor into the search algo requires changing param '-1'
            console.log("got new floor " + floor);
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
                });
        };
        getNodesAndEdges();
    }, [floor]);

    useEffect(() => {
        if (!isEditor) {
            return;
        }

        const canvas = canvasRef.current;
        if (canvas) {
            const ctx = canvas.getContext('2d');
            if (ctx) {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                const image = new Image();
                image.src = floorPlans[floor];
                image.onload = () => {
                    ctx.drawImage(image, 0, 0, 640 * resolution, 640 * resolution);
                    drawAll(nodes, edges, ctx);
                };
            }
        }
    }, [nodes, edges]);

    useEffect(() => {
        // ROUTE TRACING FOR FLOOR PLAN
        if (isEditor) {
            return;
        }

        if (destinationNodeID == -1) {
            const canvas = canvasRef.current;
            if (canvas) {
                const ctx = canvas.getContext('2d');
                if (ctx) {
                    ctx.clearRect(0, 0, canvas.width, canvas.height);
                    const image = new Image();
                    image.src = floorPlans[floor];
                    image.onload = () => {
                        ctx.drawImage(image, 0, 0, 640 * resolution, 640 * resolution);
                    };
                }
            }
        }

        const getPath = async () => {
            if (isEditor) {
                return;
            }

            // In the future, adding floor into the search algo requires changing param '-1'
            await axios
                .get(
                    `${API_ROUTES.NODEHANDLER}/breadthfirst/-1/${startNodeIDs[floor]}/${destinationNodeID}`,
                    {
                        headers: {
                            'Content-Type': 'application/json',
                        },
                    }
                )
                .then((response) => {
                    console.log(response.data);
                    setDisplayedRoute(response.data);
                });
        };
        getPath();
    }, [destinationNodeID]);

    useEffect(() => {
        if (isEditor) {
            return;
        }

        const canvas = canvasRef.current;
        if (canvas) {
            const ctx = canvas.getContext('2d');
            if (ctx) {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                const image = new Image();
                image.src = floorPlans[floor];
                image.onload = () => {
                    ctx.drawImage(image, 0, 0, 640 * resolution, 640 * resolution);
                    drawPath(displayedRoute, ctx);
                };
            }
        }
    }, [displayedRoute]);



    return (
        <>
            <canvas
                ref={canvasRef}
                height={640 * resolution}
                width={650 * resolution}
                className="h-[calc(100vh-57px)]"
            ></canvas>
            {children}
        </>
    );
};

export default Canvas;
