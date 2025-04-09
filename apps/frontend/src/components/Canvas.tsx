import React, { useRef, useState, useEffect } from 'react';
import Map from '../assets/PatriotPlace.svg'

const Canvas: React.FC<{routeName: string, key: string}> = ({routeName, key} : {routeName: string, key: string}) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const canvasCtxRef = React.useRef<CanvasRenderingContext2D | null>(null);
    const [myRoute, setMyRoute] = useState<Point[]>([])

    interface Point {
        x: number;
        y: number;
    }

    const coords22: Point[] = [
        {x: 300, y: 550}, // origin (outside ping)
        {x: 305, y: 382}, // point on path to left ping
        {x: 248, y: 387} // left ping
    ]

    const coords20L: Point[] = [
        {x: 300, y: 550}, // origin (outside ping)
        {x: 300, y: 500},
        {x: 387, y: 400} // right ping
    ]

    const coords20R: Point[] = [
        {x: 300, y: 550}, // origin (outside ping)
        {x: 639, y: 350},
        {x: 637, y: 260},
        {x: 600, y: 300},
        {x: 613, y: 315},
        {x: 623, y: 341},
        {x: 392, y: 420},
        {x: 387, y: 400} // right ping
    ]

    function drawPath( myRoute: Point[], ctx: CanvasRenderingContext2D) {
        if (myRoute.length > 0) {
            ctx.lineWidth = 3;
            ctx.strokeStyle = '#009ca6';
            ctx.moveTo(myRoute[0].x, myRoute[0].y)
            for (let i = 1; i < myRoute.length; i++) {
                ctx.lineTo(myRoute[i].x, myRoute[i].y);
                ctx.stroke();

                ctx.moveTo(myRoute[i].x, myRoute[i].y);
            }
            ctx.strokeStyle = '#66c3c9';
            ctx.fillStyle = '#66c3c9';
            for (let i = 0; i < myRoute.length; i++) {

                ctx.beginPath();
                ctx.arc(myRoute[i].x, myRoute[i].y, 3, 0, 2 * Math.PI);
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
                    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
                }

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
    }, []);
    return <canvas ref={canvasRef} height={640} width={640} className='w-[calc(100vh-57px)] h-[calc(100vh-57px)]'></canvas>;
};

export default Canvas;
