import React, { useRef, useState, useEffect } from 'react';
import Map from '../assets/PatriotPlace.svg'

const Canvas: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const canvasCtxRef = React.useRef<CanvasRenderingContext2D | null>(null);

    const coords:number[][] = [
        [600, 1100], // origin (outside ping)
        [775, 800], // right ping
        [497, 775], // left ping
        [610, 765] // point on path to left ping
    ]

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
                ctx.moveTo(...coords[0]);
                ctx.lineTo(...coords[3]);
                ctx.lineWidth = 5;
                ctx.strokeStyle = '#009ca6';
                ctx.stroke();

                ctx.moveTo(...coords[3]);
                ctx.lineTo(...coords[2]);
                ctx.lineWidth = 5;
                ctx.strokeStyle = '#009ca6';
                ctx.stroke();
            }
        };
    }, []);
    return <canvas ref={canvasRef} height={1280} width={1280} className="scale-[50%]"></canvas>;
};

export default Canvas;
