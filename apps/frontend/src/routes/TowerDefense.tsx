import { FC, useState, useRef, useEffect } from 'react';
import TD from '../assets/game/td.png';
import Doc from '../assets/game/Doc.png';
import Virus from '../assets/game/virus.png';
import { waypoints, placement } from '../TD.ts';
import {Link} from 'react-router-dom';
import { Heart } from 'lucide-react';
import Input from '../components/Input.tsx';
import Button from "../components/Button.tsx";
import { ChevronRight } from 'lucide-react';
import { API_ROUTES } from 'common/src/constants.ts';

const TowerDefense: FC = () => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const contextRef = useRef<CanvasRenderingContext2D | null>(null);
    const points = waypoints.map((point) => {return {x: point.x - 15, y: point.y - 15};});

    const [gameOver, setGameOver] = useState<boolean>(false);
    const [wave, setWave] = useState<number>(1);
    const [lives, setLives] = useState<number>(1);
    const [doctorAmt, setDoctorAmt] = useState<number>(5);
    const [doctors, setDoctors] = useState<Doctor[]>([]);
    const [initials, setInitials] = useState<string>('');
    const [message, setMessage] = useState('');

    const w: number = 900;
    const h: number = 800;
    const finalIndex = 17;
    const tileSize = 20;
    const wavesDone: number[] = [];

    const placement2D: number[][] = [];

    for (let i = 0; i < placement.length; i += 45) {
        placement2D.push(placement.slice(i, i + 45))
    }

    class PlacementTile {
        position: { x: number, y: number };
        width: number;
        height: number
        occupied: boolean;

        constructor({ position = { x: 0, y: 0 } } = { position: { x: 0, y: 0 } }) {
            this.position = position;
            this.width = 80;
            this.height = 80;
            this.occupied = false;
        }

        draw() {
            const ctx = contextRef.current;

                ctx!.strokeStyle = 'black';
                ctx!.strokeRect(this.position.x, this.position.y, this.width, this.height);
        }

        update(mouse: {x: number, y: number}) {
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

    const docsRef = useRef<Doctor[]>([]);

    useEffect(() => {
        docsRef.current = doctors;
    }, [doctors]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const handleClick = (event: MouseEvent) => {
            if (activeTile && !activeTile.occupied && doctorAmt > 0) {
                const newDoc = new Doctor({
                    position: {x: activeTile.position.x, y: activeTile.position.y},
                });
                setDoctors(prev => [...prev, newDoc])
                docsRef.current.push(newDoc);
                setDoctorAmt(prev => prev - 1);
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
    }, [doctorAmt]);

    class Enemy {
        position: { x: number; y: number };
        radius: number;
        waypointIndex: number;
        health: number;
        maxHealth: number;
        image: HTMLImageElement;


        constructor({position = {x: 0, y: 0}}, wave: number) {
            this.position = {x: position.x, y: position.y};
            this.radius = 15;
            this.waypointIndex = 1;
            this.maxHealth = 5 + Math.floor(wave / 2);
            this.health = this.maxHealth;
            this.image = new Image();
            this.image.src = Virus;
        }

        draw() {


            const ctx = contextRef.current;
            if (ctx) {
                ctx.drawImage(this.image, this.position.x, this.position.y);

                ctx.fillStyle = 'red';
                ctx.fillRect(this.position.x, this.position.y - 20, this.radius * 2, 10);

                ctx.fillStyle = 'green';
                ctx.fillRect(this.position.x, this.position.y - 20, (this.radius * 2) * (this.health / this.maxHealth), 10);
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

    class Doctor {
        position: { x: number; y: number };
        size: number;
        center: { x: number; y: number };
        projectiles: Projectile[];
        radius: number;
        target: Enemy | null;
        frames: number;
        image: HTMLImageElement;

        constructor({position = {x: 0, y: 0}}) {
            this.position = position;
            this.size = 80;
            this.center = { x: this.position.x + (this.size / 2), y: this.position.y + (this.size / 2) };
            this.projectiles = [];
            this.radius = 200;
            this.target = null;
            this.frames = 0;
            this.image = new Image();
            this.image.src = Doc;
        }

        draw() {
            const ctx = contextRef.current;
            ctx!.beginPath();
            ctx!.arc(this.center.x, this.center.y, this.radius, 0, Math.PI * 2)
            ctx!.fillStyle = 'rgba(0, 0, 0, 0.05)'
            ctx!.fill();
            ctx!.closePath();

            ctx!.drawImage(this.image, this.position.x, this.position.y);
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
        if (wavesDone.indexOf(wave) === -1)
        {
            function fib(n: number): number {
                if (n <= 1) {
                    return n;
                }
                return fib(n-1) + fib(n-2);
            }
            for (let i = 0; i < fib(wave); i++) {
                const offset = i * 80;
                enemies.push(new Enemy({position: {x: points[1].x + offset, y: points[1].y}}, wave));
            }
        }
    }

    useEffect(() => {
        startWave(wave);
        wavesDone.push(wave);
    }, []);



    function animate() {
        const animationID = requestAnimationFrame(animate);
        const ctx = contextRef.current;
        if (ctx) {
            ctx.drawImage(image, 0, 0, w, h);
            for (let i = enemies.length - 1; i >= 0; i--) {
                const enemy = enemies[i];

                if (enemy.position.y + enemy.radius < 0) {
                    setLives((prev) => {
                        if (prev - 1 <= 0) {
                            setGameOver(true);
                            cancelAnimationFrame(animationID);
                        }
                        return prev - 1;
                    });
                    enemies.splice(i, 1);
                }
                enemy.update();
            }
            if (enemies.length === 0 && !gameOver){
                setWave(prev => {
                    const next = prev + 1;
                    startWave(next);
                    wavesDone.push(next);
                    return next;
                })
            }

            placementTiles.forEach(tile => {
                tile.update(mouse);
            })

            docsRef.current.forEach(doctor => {
                doctor.update();
                doctor.target = null;
                const validEnemies = enemies.filter(enemy => {
                    const xDist = (enemy.position.x + 15) - doctor.center.x;
                    const yDist = (enemy.position.y + 15) - doctor.center.y;
                    const distance = Math.hypot(xDist, yDist);
                    return distance < enemy.radius + doctor.radius;
                })
                doctor.target = validEnemies[0];

                for (let i = doctor.projectiles.length - 1; i >= 0; i--)
                {
                    const projectile = doctor.projectiles[i];
                    projectile.update();

                    const xDist = (projectile.enemy.position.x + 15) - projectile.position.x;
                    const yDist = (projectile.enemy.position.y + 15) - projectile.position.y;
                    const distance = Math.hypot(xDist, yDist);
                    if (distance < projectile.enemy.radius + projectile.radius) {
                        projectile.enemy.health -= 1;
                        if (projectile.enemy.health === 0) {
                            const enemyIndex = enemies.findIndex((enemy) => {
                                return projectile.enemy === enemy;
                            });
                            if (enemyIndex > -1) {
                                enemies.splice(enemyIndex, 1);
                            }
                        }


                        doctor.projectiles.splice(i, 1);
                    }
                }
            })
        }
    }


    const mouse: {x: number, y: number} = {
        x: 0,
        y: 0
    }


    function handleRefresh() {
        // @ts-expect-error passing false works as intended (and it doesn't work with 0 arguments)
        window.location.reload(false);
    }

    const handleSubmit = async () => {
        try {
            const response = await fetch(`${API_ROUTES.LEADERBOARD}/${initials.toUpperCase()}/${wave}`,
                { method: 'POST'}
            );
            if (!response.ok) throw new Error('Submission failed');
            setMessage('Submission successful! Head back to the landing page to check out your place!');
        }
        catch (error) {
            console.error('Submission error', error);
            setMessage('Submission failed -- please try again!');
        }
    };

    return (
        <>
                <div className="relative w-screen h-screen flex justify-center items-center">
                    <div className="relative">
                        <canvas ref={canvasRef} ></canvas>
                        <div className="absolute top-0 right-0 m-3 mr-5 p-4 text-black font-sans text-3xl bg-accent-50 border text-center">
                            <span>Wave: {wave}</span>
                            <br/>
                            <span>Doctors: {doctorAmt}</span>
                            <span className="flex items-center gap-1 justify-center">
                                <Heart/> {lives}
                            </span>
                        </div>
                    </div>
                    {gameOver && (
                        <div className="absolute inset-0 flex justify-center items-center bg-black/60">
                            <div className="bg-red-800 p-8 rounded-lg shadow-xl text-center">
                                <b className="font-sans text-7xl">
                                    Game Over!
                                </b>
                                <p className="font-sans text-3xl pt-5">You let the viruses breach containment in {wave} waves!</p><br/>
                                <p>Enter your initials and submit to save your score: </p>
                                <div className="flex flex-col gap-2">
                                    <div className="flex items-center justify-center">
                                       <div className="flex flex-col items-center justify-center">
                                           <div className="flex bg-red-900 w-75 p-2 rounded-2xl shadow-sm mx-4 mt-4 justify-center">
                                               <Input
                                                   value={initials}
                                                   className="rounded-none -outline-offset-2"
                                                   placeholder="Enter Three-Letter Initials"
                                                   onChange={(e) => {
                                                       setInitials(e.target.value.substring(0,3).toUpperCase());
                                                   }}
                                                   onKeyDown={(e) => {
                                                       if (e.key === 'Enter') handleSubmit();
                                                   }}
                                               />
                                               <Button
                                                   className="rounded-l-none hover:cursor-pointer"
                                                   variant="regular"
                                                   icon={<ChevronRight />}
                                                   onClick={() => handleSubmit()}
                                               />
                                           </div>
                                           {message && (
                                               <p className={`text-md font-bold mt-2 text-black`}>
                                                   {message}
                                               </p>
                                           )}
                                       </div>
                                    </div>
                                    <div className='flex gap-4 items-center justify-center'>
                                        <Button
                                            variant='destructive'
                                            text="Retry"
                                            rounded={true}
                                            className='text-white bg-red-900'
                                            onClick={handleRefresh}
                                        />
                                        <Link to="/game">
                                            <span className="bg-red-900 text-white font-sans font-bold p-3 rounded-full">Return to Landing Page</span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
        </>
    )
};



export default TowerDefense;
