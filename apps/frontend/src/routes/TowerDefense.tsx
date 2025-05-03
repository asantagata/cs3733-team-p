import { FC, useState, useRef, useEffect } from 'react';
import TD from '../assets/game/TD.png';
import { waypoints, placement } from '../TD.ts';

const TowerDefense: FC = () => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const contextRef = useRef<CanvasRenderingContext2D | null>(null);
    const points = waypoints.map((point) => {return {x: point.x - 15, y: point.y - 15};});

    const [gameOver, setGameOver] = useState<boolean>(false);
    const [wave, setWave] = useState<number>(1);

    const w: number = 900;
    const h: number = 800;
    const finalIndex = 17;
    const tileSize = 20;
    let lives = 10;

    const placement2D: number[][] = [];

    for (let i = 0; i < placement.length; i += 45) {
        placement2D.push(placement.slice(i, i + 45))
    }

    class PlacementTile {
        position: { x: number, y: number };
        width: number;
        height: number
        color: string;
        occupied: boolean;

        constructor({ position = { x: 0, y: 0 } } = { position: { x: 0, y: 0 } }) {
            this.position = position;
            this.width = 80;
            this.height = 80;
            this.color = 'rgba(0, 0, 0, 0.2)';
            this.occupied = false;
        }

        draw() {
            const ctx = contextRef.current;
            ctx!.fillStyle = this.color;
            ctx!.fillRect(this.position.x, this.position.y, this.width, this.height);
        }

        update(mouse: {x: number, y: number}) {
            if (mouse.x > this.position.x && mouse.x < this.position.x + this.width && mouse.y > this.position.y && mouse.y < this.position.y + this.height) {
                this.color = 'rgba(100, 100, 100, 0.2)';
            }
            else {
                this.color = 'rgba(0,0,0,0.2)';
            }
            this.draw();
        }
    }

    const placementTiles: PlacementTile[] = [];
    let activeTile: PlacementTile | null = null;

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
                image.onload = () => {
                    animate();
                };

            }
        }
    }, []);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const handleClick = (event: MouseEvent) => {
            if (activeTile && !activeTile.occupied) {
                buildings.push(new Building({
                    position: {x: activeTile.position.x, y: activeTile.position.y},
                }))
                activeTile.occupied = true;
            }

        };

        const handleMouseMove = (event: MouseEvent) => {
            mouse.x = event.offsetX;
            mouse.y = event.offsetY;

            activeTile = null;
            for (let i = 0; i < placementTiles.length; i++) {
                const tile = placementTiles[i];
                if (mouse.x > tile.position.x && mouse.x < tile.position.x + tile.width &&
                    mouse.y > tile.position.y && mouse.y < tile.position.y + tile.height) {
                    activeTile = placementTiles[i];
                    break;
                }
            }
        };

        canvas.addEventListener('click', handleClick);
        canvas.addEventListener('mousemove', handleMouseMove);

        return () => {
            canvas.removeEventListener('click', handleClick);
            canvas.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    class Enemy {
        position: { x: number; y: number };
        radius: number;
        waypointIndex: number;
        health: number;


        constructor({position = {x: 0, y: 0}}) {
            this.position = {x: position.x, y: position.y};
            this.radius = 15;
            this.waypointIndex = 1;
            this.health = 3;
        }

        draw() {
            const ctx = contextRef.current;
            if (ctx) {
                ctx.fillStyle = 'red';
                ctx.beginPath();
                ctx.arc(this.position.x + 15, this.position.y + 15, this.radius, 0, 2 * Math.PI);
                ctx.fill();
                ctx.closePath();

                ctx.fillStyle = 'red';
                ctx.fillRect(this.position.x, this.position.y - 20, this.radius * 2, 10);

                ctx.fillStyle = 'green';
                ctx.fillRect(this.position.x, this.position.y - 20, (this.radius * 2) * (this.health / 3), 10);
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

    class Building {
        position: { x: number; y: number };
        size: number;
        center: { x: number; y: number };
        projectiles: Projectile[];
        radius: number;
        target: Enemy | null;
        frames: number;

        constructor({position = {x: 0, y: 0}}) {
            this.position = position;
            this.size = 80;
            this.center = { x: this.position.x + (this.size / 2), y: this.position.y + (this.size / 2) };
            this.projectiles = [];
            this.radius = 200;
            this.target = null;
            this.frames = 0;
        }

        draw() {
            const ctx = contextRef.current;
            ctx!.fillStyle = 'blue';
            ctx!.fillRect(this.position.x, this.position.y, this.size, this.size);

            ctx!.beginPath();
            ctx!.arc(this.center.x, this.center.y, this.radius, 0, Math.PI * 2)
            ctx!.fillStyle = 'rgba(0, 0, 0, 0.2)'
            ctx!.fill();
            ctx!.closePath();
        }

        update() {
            this.draw();
            if (this.frames % 80 === 0 && this.target) {
                this.projectiles.push(new Projectile({
                        position: {
                            x: this.center.x,
                            y: this.center.y
                        }},
                    this.target
                ))
            }
            this.frames++;
        }
    }

    class Projectile {
        position: { x: number; y: number };
        velocity: { x: number; y: number };
        enemy: Enemy;
        radius: number;

        constructor({position = {x: 0, y: 0}}, enemy: Enemy) {
            this.position = position;
            this.velocity = {x: 0, y: 0};
            this.enemy = enemy;
            this.radius = 10;
        }

        draw() {
            const ctx = contextRef.current;
            ctx!.beginPath();
            ctx!.arc(this.position.x, this.position.y, this.radius, 0, 2 * Math.PI);
            ctx!.fillStyle = 'green';
            ctx!.fill();
            ctx!.closePath();
        }

        update() {
            this.draw();

            const angle = Math.atan2((this.enemy.position.y + 15) - this.position.y, (this.enemy.position.x + 15) - this.position.x);
            this.velocity.x = Math.cos(angle) * 3;
            this.velocity.y = Math.sin(angle) * 3;

            this.position.x += this.velocity.x;
            this.position.y += this.velocity.y;
        }
    }

    const enemies: Enemy[] = [];
    function startWave(wave: number) {
        function fib(n: number): number {
            if (n <= 1) {
                return n;
            }
            return fib(n-1) + fib(n-2);
        }
        for (let i = 0; i < fib(wave); i++) {
            const offset = i * 80;
            enemies.push(new Enemy({position: {x: points[1].x + offset, y: points[1].y}}));
        }
    }

    useEffect(() => {
        startWave(wave);
    }, []);

    const buildings: Building[] = [];

    function animate() {
        const animationID = requestAnimationFrame(animate);
        const ctx = contextRef.current;
        if (ctx) {
            ctx.drawImage(image, 0, 0, w, h);
            for (let i = enemies.length - 1; i >= 0; i--) {
                const enemy = enemies[i];
                enemy.update();

                if (enemy.position.y + enemy.radius < 0) {
                    lives--;
                    enemies.splice(i, 1);

                    if (lives === 0) {
                        setGameOver(true);
                        cancelAnimationFrame(animationID);
                    }
                }
            }
            if (enemies.length === 0 && !gameOver) {
                setWave(prev => {
                    const next = prev + 1;
                    startWave(next);
                    return next;
                })
            }

            placementTiles.forEach(tile => {
                tile.update(mouse);
            })

            buildings.forEach(building => {
                building.update();
                building.target = null;
                const validEnemies = enemies.filter(enemy => {
                    const xDist = (enemy.position.x + 15) - building.center.x;
                    const yDist = (enemy.position.y + 15) - building.center.y;
                    const distance = Math.hypot(xDist, yDist);
                    return distance < enemy.radius + building.radius;
                })
                building.target = validEnemies[0];

                for (let i = building.projectiles.length - 1; i >= 0; i--)
                {
                    const projectile = building.projectiles[i];
                    projectile.update();

                    const xDist = (projectile.enemy.position.x + 15) - projectile.position.x;
                    const yDist = (projectile.enemy.position.y + 15) - projectile.position.y;
                    const distance = Math.hypot(xDist, yDist);
                    if (distance < projectile.enemy.radius + projectile.radius) {
                        projectile.enemy.health -= 1;
                        if (projectile.enemy.health <= 0) {
                            const enemyIndex = enemies.findIndex((enemy) => {
                                return projectile.enemy === enemy;
                            });
                            if (enemyIndex > -1) {
                                enemies.splice(enemyIndex, 1);
                            }
                        }


                        building.projectiles.splice(i, 1);
                    }
                }
            })
        }
    }


    const mouse: {x: number, y: number} = {
        x: 0,
        y: 0
    }




    return (
        <div className="relative w-screen h-screen flex justify-center items-center">
            <div className="relative">
                <canvas ref={canvasRef} ></canvas>
            </div>
            {gameOver && (
                <div className="absolute inset-0 flex justify-center items-center bg-black/60">
                    <div className="bg-red-800 p-8 rounded-lg shadow-xl text-center ">
                        <b className="font-sans text-7xl">
                            Game Over!
                        </b>
                        <p className="font-sans text-3xl pt-5">You let the viruses make it out of the hospital in {wave} waves!</p>
                    </div>
                </div>
            )}
        </div>
    )
};



export default TowerDefense;
