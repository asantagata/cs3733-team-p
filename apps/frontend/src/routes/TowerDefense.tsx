import { FC, useState, useRef, useEffect } from 'react';
import TD from '../assets/game/TD.png';
import { waypoints, placement } from '../TD.ts';


const TowerDefense: FC = () => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const contextRef = useRef<CanvasRenderingContext2D | null>(null);
    const points = waypoints.map((point) => {return {x: point.x - 15, y: point.y - 15};});

    const w: number = 900;
    const h: number = 800;
    const finalIndex = 15;
    const tileSize = 20;

    const placement2D: number[][] = [];

    for (let i = 0; i < placement.length; i += 45) {
        placement2D.push(placement.slice(i, i + 45))
    }

    class PlacementTile {
        position: { x: number, y: number };
        size: number;
        color: string;

        constructor({ position = { x: 0, y: 0 } } = { position: { x: 0, y: 0 } }) {
            this.position = position;
            this.size = 20;
            this.color = 'rgba(0, 0, 0, 0.2)';
        }

        draw() {
            const ctx = contextRef.current;
            ctx!.fillStyle = this.color;
            ctx!.fillRect(this.position.x, this.position.y, this.size, this.size);
        }
    }

    const placementTiles: PlacementTile[] = [];

    placement2D.forEach((row, y) => {
        row.forEach((symbol, x) => {
            if (symbol === 1) {
                placementTiles.push(new PlacementTile({position: {x: x * tileSize, y: y * tileSize }}));
            }
        })
    })

    const image = new Image();
    image.src = TD;

    useEffect(() => {

        if (canvasRef.current) {
            contextRef.current = canvasRef.current.getContext('2d');
            canvasRef.current.width = w;
            canvasRef.current.height = h;
            if (contextRef.current) {
                const ctx = contextRef.current;
                image.onload = () => {
                    animate();
                };

            }
        }
    }, []);

    class Enemy {
        position: { x: number; y: number };
        width: number;
        height: number;
        waypointIndex: number;


        constructor({position = {x: 0, y: 0}}) {
            this.position = {x: position.x, y: position.y};
            this.width = 30;
            this.height = 30;
            this.waypointIndex = 1;
        }

        draw() {
            const ctx = contextRef.current;
            if (ctx) {
                ctx.fillStyle = 'red';
                ctx.fillRect(this.position.x, this.position.y, this.width, this.height);
            }
        }


        update() {
            this.draw();

            const waypoint = points[this.waypointIndex];
            const yDist = waypoint.y - this.position.y;
            const xDist = waypoint.x - this.position.x;
            const angle = Math.atan2(yDist, xDist);
            const xVelo = Math.cos(angle);
            const yVelo = Math.sin(angle);

            this.position.x += xVelo;
            this.position.y += yVelo;

            if (Math.round(this.position.x) === waypoint.x && Math.round(this.position.y) === waypoint.y && this.waypointIndex < finalIndex) {
                this.waypointIndex++;
            }
        }
    }

    const enemies: Enemy[] = [];
    for (let i = 0; i < 10; i++) {
        const offset = i * 80;
        enemies.push(new Enemy({position: {x: points[1].x + offset, y: points[1].y}}));
    }
    //const enemy2: Enemy = new Enemy({position: { x: 100, y: 0 }});

    function animate() {
        requestAnimationFrame(animate);
        const ctx = contextRef.current;
        if (ctx) {
            ctx.drawImage(image, 0, 0, w, h);
            enemies.forEach((enemy) => {
                enemy.update();
            })
            ctx.fillStyle = 'green';
            placementTiles.forEach(tile => {
                tile.draw();
            })
        }
    }

    return (
        <div className="flex flex-col items-center">
            <div className={`flex items-center h-[900px]`}>
                <canvas ref={canvasRef} onMouseMove={(event) => {
                    const element: HTMLElement = event.target;
                    const rect = element.getBoundingClientRect();
                    const scaleX = 900 / rect.width;    // relationship bitmap vs. element for x
                    const scaleY = 800 / rect.height;  // relationship bitmap vs. element for y

                    const x = Math.floor((event.clientX - rect.left) * scaleX);
                    const y = Math.floor((event.clientY - rect.top) * scaleY);

                    console.log(x, y);
                }}></canvas>
            </div>
        </div>
    )
};


export default TowerDefense;
