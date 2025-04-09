import React, { useRef, useState, useEffect } from 'react';
import Map from '../assets/FloorPlan.svg'

const Canvas: React.FC<{routeName: string, key: string}> = ({routeName, key} : {routeName: string, key: string}) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const canvasCtxRef = React.useRef<CanvasRenderingContext2D | null>(null);
    const [myRoute, setMyRoute] = useState<Point[]>([])
    const resolution = 2;

    interface Point {
        x: number;
        y: number;
    }

    const originNode: Point = {x: 299, y: 555}

    const coords22: Point[] = [
        originNode, // origin (outside ping)
        {x: 305, y: 382}, // point on path to left ping
        {x: 248, y: 387} // 22 ping
    ]

    const coords20L: Point[] = [
        originNode, // origin (outside ping)
        {x: 300, y: 500},
        {x: 387, y: 400} // 20L ping
    ]

    const coords20R: Point[] = [
        originNode, // origin (outside ping)
        {x: 642, y: 350},
        {x: 637, y: 260},
        {x: 600, y: 300} // 20R ping
    ]

    function drawPath( myRoute: Point[], ctx: CanvasRenderingContext2D) {
        if (myRoute.length > 0) {
            ctx.lineWidth = 3 * resolution;
            ctx.strokeStyle = '#009ca6';
            ctx.moveTo(myRoute[0].x * resolution, myRoute[0].y * resolution);
            for (let i = 1; i < myRoute.length; i++) {
                ctx.lineTo(myRoute[i].x * resolution, myRoute[i].y * resolution);
                ctx.stroke();
                ctx.moveTo(myRoute[i].x * resolution, myRoute[i].y * resolution);
            }
            ctx.strokeStyle = '#66c3c9';
            ctx.fillStyle = '#66c3c9';
            for (let i = 0; i < myRoute.length; i++) {
                ctx.beginPath();
                ctx.arc(myRoute[i].x * resolution, myRoute[i].y * resolution, 5 * resolution, 0, 2 * Math.PI);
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
                        drawPath(coords22, ctx);
                    } else if (routeName == '20L') {
                        drawPath(coords20L, ctx);
                    } else if (routeName == '20R') {
                        drawPath(coords20R, ctx);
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
