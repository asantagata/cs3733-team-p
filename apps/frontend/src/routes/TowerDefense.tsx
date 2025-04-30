import { FC, useState, useRef, useEffect } from 'react';

const TowerDefense: FC = () => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const contextRef = useRef<CanvasRenderingContext2D | null>(null);

    const w: number = 900;
    const h: number = 800;
    useEffect(() => {

        if (canvasRef.current) {
            contextRef.current = canvasRef.current.getContext('2d');
            canvasRef.current.width = w;
            canvasRef.current.height = h;
        }
        if (contextRef.current)
        {
            contextRef.current.fillRect(0, 0, w, h);
        }
    }, []);

    return (
        <div className="flex flex-col items-center">
            <div className={`flex items-center h-[${h + 100}px]`}>
                <canvas ref={canvasRef}></canvas>
            </div>
        </div>
    )
};


export default TowerDefense;
