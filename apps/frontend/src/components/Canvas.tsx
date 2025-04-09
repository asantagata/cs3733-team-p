import React, { useRef, useState, useEffect } from 'react';
import Map from '../assets/PatriotPlace.svg'

const Canvas: React.FC<{routeName: string, key: string}> = ({routeName, key} : {routeName: string, key: string}) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const canvasCtxRef = React.useRef<CanvasRenderingContext2D | null>(null);

    const coords22:number[][] = [
        [600 / 2, 1100 / 2], // origin (outside ping)
        //[775 / 2, 800 / 2], // right ping
        [497 / 2, 775 / 2], // left ping
        [610 / 2, 765 / 2] // point on path to left ping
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
                if (routeName == '22') {
                    ctx.moveTo(...coords22[0]);
                    ctx.lineTo(...coords22[2]);
                    ctx.lineWidth = 5;
                    ctx.strokeStyle = '#009ca6';
                    ctx.stroke();

                    ctx.moveTo(...coords22[2]);
                    ctx.lineTo(...coords22[1]);
                    ctx.stroke();
                }
            }
        }
    }, []);
    return <canvas ref={canvasRef} height={1280 / 2} width={1280 / 2}></canvas>;
};

export default Canvas;
