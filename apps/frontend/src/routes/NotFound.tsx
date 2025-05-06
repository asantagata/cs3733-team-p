import { FC, useRef, useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import H from '../components/H';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import { getTheme } from '../colorUtils.ts';

const NotFound: FC = () => {
    const [start, setStart] = useState(false);
    const [win, setWin] = useState(false);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const playerRef = useRef({ x: 225, y: 350, width: 50, height: 10, velocityX: 0});
    const ballRef = useRef({x: 250, y: 200, radius: 5, velocity: 3, angle: 0})
    const colors = getTheme();
    const bricksRef = useRef([{ x: 5, y: 5, width: 50, height: 10, color: colors.accent[500]},
                                                                { x: 5, y: 20, width: 50, height: 10, color: colors.accent[400]},
                                                                { x: 5, y: 35, width: 50, height: 10, color: colors.accent[300]},
                                                                { x: 5, y: 50, width: 50, height: 10, color: colors.accent[200]},
                                                                { x: 5, y: 65, width: 50, height: 10, color: colors.accent[100]}]);

    const navigate = useNavigate();



    for(let i=1; i<10; i++){
        bricksRef.current.push({ x: (i*55)+5, y: 5, width: 50, height: 10, color: colors.accent[500] });
        bricksRef.current.push({ x: (i*55)+5, y: 20, width: 50, height: 10, color: colors.accent[400] });
        bricksRef.current.push({ x: (i*55)+5, y: 35, width: 50, height: 10, color: colors.accent[300] });
        bricksRef.current.push({ x: (i*55)+5, y: 50, width: 50, height: 10, color: colors.accent[200] });
        bricksRef.current.push({ x: (i*55)+5, y: 65, width: 50, height: 10, color: colors.accent[100] });
    }



    useEffect(() => {

        const canvas = canvasRef.current;



        window.addEventListener('keydown', (e) => {
            switch (e.key) {
                case 'd':
                    if(canvas && playerRef.current.x + playerRef.current.width < canvas.width){
                        playerRef.current.velocityX = 4;
                    }else {
                        playerRef.current.velocityX = 0;
                    }

                    break;
                case 'ArrowRight':
                    if(canvas && playerRef.current.x + playerRef.current.width < canvas.width){
                        playerRef.current.velocityX = 4;
                    }else {
                        playerRef.current.velocityX = 0;
                    }

                    break;
                case 'a':
                    if(canvas && playerRef.current.x > 0){
                        playerRef.current.velocityX = -4;
                    }else {
                        playerRef.current.velocityX = 0;
                    }
                    break;
                case 'ArrowLeft':
                    if(canvas && playerRef.current.x > 0){
                        playerRef.current.velocityX = -4;
                    }else {
                        playerRef.current.velocityX = 0;
                    }
                    break;
            }
        });
        window.addEventListener('keyup', (e) => {
            if(e.key == 'd' || e.key == 'a' || e.key == 'ArrowLeft' || e.key == 'ArrowRight'){
                playerRef.current.velocityX = 0;
            }
        });


        if(canvas){
            const ctx = canvas.getContext('2d');

            if(ctx){

            if(!start){
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.rect(0, 0, 500, 400);
                ctx.fillStyle = colors.accent[950];
                ctx.fill();

                ctx.font = "50px serif";
                ctx.fillStyle = "white";
                ctx.fillText("Press Start", 125, 250);
                return;
            }

            if(win){
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.rect(0, 0, 500, 400);
                ctx.fillStyle = colors.accent[950];
                ctx.fill();

                ctx.font = "50px serif";
                ctx.fillStyle = "white";
                ctx.fillText("YOU WIN", 125, 250);

                ctx.font = "25px serif";
                ctx.fillStyle = "white";
                ctx.fillText("Press screen to Return to Home Page", 100, 250);
                return;
            }

            const gameLoop = () => {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.rect(0, 0, 500, 400);
                ctx.fillStyle = colors.accent[950];
                ctx.fill();


                playerRef.current.x += playerRef.current.velocityX;

                ctx.fillStyle = 'white';
                ctx.fillRect(playerRef.current.x, playerRef.current.y, playerRef.current.width, playerRef.current.height);


                ballRef.current.y += ballRef.current.velocity;
                ballRef.current.x += ballRef.current.velocity*ballRef.current.angle;


                ctx.fillStyle = 'white';
                ctx.beginPath();
                ctx.arc(ballRef.current.x, ballRef.current.y, ballRef.current.radius, 0, 2 * Math.PI);
                ctx.fill();


                if((ballRef.current.y+5 > playerRef.current.y) &&
                    (ballRef.current.y-5 < playerRef.current.y+playerRef.current.height) &&
                    (ballRef.current.x+5 > playerRef.current.x) &&
                    (ballRef.current.x-5 < playerRef.current.x +playerRef.current.width)){


                    ballRef.current.angle = ((playerRef.current.x + (playerRef.current.width/2)) - ballRef.current.x)/10;

                    if(Math.abs(ballRef.current.angle) > 5){
                        ballRef.current.velocity *= -(1/((Math.abs(ballRef.current.angle) * 4)));
                    }else{
                        ballRef.current.velocity *= -(1);
                    }

                }

                if(ballRef.current.y-5 < 0){
                    ballRef.current.velocity *= -1;
                }

                if(ballRef.current.x < 0 || ballRef.current.x> canvas.width){
                    ballRef.current.angle *= -1;
                }

                if(ballRef.current.y > canvas.height ){
                    window.location.reload();
                }





                for(let i=0; i<bricksRef.current.length; i++){
                    const brickTemp = bricksRef.current[i];
                    ctx.fillStyle = brickTemp.color;
                    ctx.fillRect(brickTemp.x, brickTemp.y, brickTemp.width, brickTemp.height);

                    if((ballRef.current.y+5 > brickTemp.y) &&
                        (ballRef.current.y-5 < brickTemp.y+brickTemp.height) &&
                        (ballRef.current.x+5 > brickTemp.x) &&
                        (ballRef.current.x-5 < brickTemp.x + brickTemp.width)){
                        ballRef.current.angle = ((brickTemp.x + (brickTemp.width/2)) - ballRef.current.x)/10;

                        if(Math.abs(ballRef.current.angle) > 5){
                            ballRef.current.velocity *= -(1/((Math.abs(ballRef.current.angle) * 4)));
                        }else{
                            ballRef.current.velocity *= -(1);
                        }

                        bricksRef.current.splice(i, 1);
                    }

                }
                console.log(bricksRef.current.length);

                if(bricksRef.current.length<=0){
                    console.log("Win");
                    navigate('/');
                }

                requestAnimationFrame(gameLoop);
            };

            gameLoop();
            }

        }

    }, [start]);

    return (
        <main className="flex flex-col h-[calc(100vh-114px)] p-10 gap-5 items-center justify-center text-center">
            <H variant={1} text="404" />
            <H variant={4} text="Page Not Found" />
            <p>The page you were looking for was not found.</p>
            <Link to="/">
                <Button variant="suggested" text="Home" className="cursor-pointer" />
            </Link>
            <canvas ref={canvasRef} width={500} height={400} onClick={() => {

                if (!start){setStart(true);}

            }}/>

        </main>
    );
};

export default NotFound;
