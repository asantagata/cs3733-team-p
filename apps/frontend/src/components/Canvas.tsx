import React, { useRef, useState, useEffect } from 'react';
import Map from '../assets/FloorPlan.svg'
import { Node, nodes, Edge, edges } from '../../../../packages/common/src/breadthfirst.ts';
import BreadthFirstSearchStart from '../../../../packages/common/src/breadthfirst.ts';

const Canvas: React.FC<{routeName: string, key: string}> = ({routeName, key} : {routeName: string, key: string}) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const canvasCtxRef = React.useRef<CanvasRenderingContext2D | null>(null);
    const resolution = 2;

    const parkingLot: Node = nodes[0];
    const kiosk22: Node = nodes[2];
    const kiosk20L: Node = nodes[4];
    const kiosk20R: Node = nodes[7];

    function BFSLocal(start: Node, end: Node): Node[] {
        return BreadthFirstSearchStart(start.id, end.id, nodes, edges);
    }

    function drawPath( myRoute: Node[], ctx: CanvasRenderingContext2D) {
        if (myRoute.length > 0) {
            ctx.lineWidth = 3 * resolution;
            ctx.strokeStyle = '#009ca6';
            ctx.moveTo(myRoute[0].xCoord * resolution, myRoute[0].yCoord * resolution);
            for (let i = 1; i < myRoute.length; i++) {
                ctx.lineTo(myRoute[i].xCoord * resolution, myRoute[i].yCoord * resolution);
                ctx.stroke();
                ctx.moveTo(myRoute[i].xCoord * resolution, myRoute[i].yCoord * resolution);
            }
            ctx.strokeStyle = '#66c3c9';
            ctx.fillStyle = '#66c3c9';
            for (let i = 0; i < myRoute.length; i++) {
                ctx.beginPath();
                ctx.arc(myRoute[i].xCoord * resolution, myRoute[i].yCoord * resolution, 5 * resolution, 0, 2 * Math.PI);
                ctx.fill();
                ctx.stroke();
            }
        }
    }

    useEffect(() => {
        const canvas = canvasRef.current;
        if (canvas) {
            const ctx = canvas.getContext('2d');
            if (ctx) {
                const image = new Image();
                image.src = Map;
                image.onload = () => {
                    ctx.drawImage(image, 0, 0, 640 * resolution, 640 * resolution);

                    if (routeName == '22') {
                        drawPath(BFSLocal(parkingLot, kiosk22), ctx);
                    } else if (routeName == '20L') {
                        drawPath(BFSLocal(parkingLot, kiosk20L), ctx);
                    } else if (routeName == '20R') {
                        drawPath(BFSLocal(parkingLot, kiosk20R), ctx);
                    } else {
                        drawPath([], ctx);
                    }
                }
            }
        }
    }, []);
    return <canvas ref={canvasRef} height={650 * resolution} width={650 * resolution} className='w-[calc(100vh-57px)] h-[calc(100vh-57px)]'></canvas>;
};

export default Canvas;
