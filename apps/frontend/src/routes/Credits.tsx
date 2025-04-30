import { FC } from 'react';
import H from '../components/H';
import Card from "../components/Card.tsx";
import Discord from '../assets/credits-icons/Discord-Emblem.png';
import Slack from '../assets/credits-icons/Slack_icon_2019.svg.png';
import Git from '../assets/credits-icons/git.png';
import Node from '../assets/credits-icons/Node.js_logo.svg.png';
import Webstorm from '../assets/credits-icons/WebStorm_Icon.svg.png';
import Blender from '../assets/credits-icons/blender.png';
import Bruno from '../assets/credits-icons/bruno.png';
import Ibis from '../assets/credits-icons/ibispaint.png';
import Prisma from '../assets/credits-icons/prisma.png';
import Postgres from '../assets/credits-icons/postgresql.png';
import Re from '../assets/credits-icons/react.png';
import HTML from '../assets/credits-icons/html.png';
import CSS from '../assets/credits-icons/css.png';
import TypeScript from '../assets/credits-icons/typescript.png';
import Yarn from '../assets/credits-icons/yarn.png';
import Turbo from '../assets/credits-icons/turbo.png';
import ESLint from '../assets/credits-icons/eslint.png';
import Docker from '../assets/credits-icons/docker.png';
import Prettier from '../assets/credits-icons/prettier.png';
import Traefik from '../assets/credits-icons/traefik.png';



const Credits: FC = () => {

    return (
        <main className="text-center">
            <div>
                <H className="mt-4" variant={3} text="Credits" />
            </div>

            <div className="mt-10 px-50 grid grid-cols-2 gap-10">
                <div>
                    <div>
                        <H className="m-4" variant={4} text="Communications" />
                        <div className="grid grid-cols-2 gap-5">
                            <Card className="flex flex-col items-center pt-5">
                                <img src={Slack} className="rounded h-24" alt={"Slack logo"}/>
                                <H className="mt-4 p-4" variant={5} text="Slack" />
                            </Card>
                            <Card className="flex flex-col items-center pt-5">
                                <img src={Discord} className="rounded h-24" alt={"Discord logo"}/>
                                <H className="mt-4 p-4" variant={5} text="Discord" />
                            </Card>
                        </div>
                    </div>

                    <div>
                        <H className="m-4" variant={4} text="Software" />
                        <div className="grid grid-cols-2 gap-10">
                            <Card className="flex flex-col items-center pt-5">
                                <img src={Webstorm} className="rounded h-24" alt={"Webstorm logo"}/>
                                <H className="mt-4 p-4" variant={5} text="Webstorm 2024.3.5" />
                            </Card>
                            <Card className="flex flex-col items-center pt-5">
                                <img src={Docker} className="rounded h-24" alt={"Docker logo"}/>
                                <H className="mt-4 p-4"  variant={5} text="Docker 28.0.2, 4.38.0 and 4.39.0"/>
                            </Card>
                            <Card className="flex flex-col items-center pt-5">
                                <img src={Bruno} className="rounded h-24" alt={"Bruno logo"}/>
                                <H className="mt-4 p-4" variant={5} text="Bruno 1.39.1 and 1.40.0" />
                            </Card>
                            <Card className="flex flex-col items-center pt-5">
                                <img src={Ibis} className="rounded h-24" alt={"Ibis Paint logo"}/>
                                <H className="mt-4 p-4" variant={5} text="Ibis Paint" />
                            </Card>
                            <Card className="flex flex-col items-center pt-5">
                                <img src={Blender} className="rounded h-24" alt={"Blender logo"}/>
                                <H className="mt-4 p-4" variant={5} text="Blender" />
                            </Card>
                        </div>
                    </div>
                </div>


                <div>
                    <H className="m-4" variant={4} text="Project" />
                    <div className="grid grid-cols-2 gap-10">
                        <Card className="flex flex-col items-center pt-5">
                            <img src={Git} className="rounded h-24" alt={"Git logo"}/>
                            <H className="mt-4 p-4" variant={5} text="Git 2.34.1 and 2.49.0" />
                        </Card>
                        <Card className="flex flex-col items-center pt-5">
                            <img src={Node} className="rounded h-24" alt={"Node logo"}/>
                            <H className="mt-4 p-4" variant={5} text="Node.js" />
                        </Card>
                        <Card className="flex flex-col items-center pt-5">
                            <img src={Re} className="rounded h-24" alt={"React logo"}/>
                            <H className="mt-4 p-4" variant={5} text="React/Vite" />
                        </Card>
                        <Card className="flex flex-col items-center pt-5">
                            <img src={HTML} className="rounded h-24" alt={"HTML logo"}/>
                            <H className="mt-4 p-4" variant={5} text="HTML" />
                        </Card>
                        <Card className="flex flex-col items-center pt-5">
                            <img src={TypeScript} className="rounded h-24" alt={"TypeScript logo"}/>
                            <H className="mt-4 p-4" variant={5} text="TypeScript" />
                        </Card>
                        <Card className="flex flex-col items-center pt-5">
                            <img src={CSS} className="rounded h-24" alt={"CSS logo"}/>
                            <H className="mt-4 p-4" variant={5} text="CSS" />
                        </Card>
                        <Card className="flex flex-col items-center pt-5">
                            <img src={Postgres} className="rounded h-24" alt={"Postgresql logo"}/>
                            <H className="mt-4 p-4" variant={5} text="PostgreSQL 17.4 and 17.4.1" />
                        </Card>
                        <Card className="flex flex-col items-center pt-5">
                            <img src={Prisma} className="rounded h-24" alt={"Discord logo"}/>
                            <H className="mt-4 p-4" variant={5} text="PrismaORM" />
                        </Card>
                    </div>
                </div>
            </div>

            <div className="m-4">
                <H className="m-4" variant={4} text="Libraries" />
                <div className="mt-10 px-50 grid grid-cols-3 gap-10">
                    <Card className="flex flex-col items-center pt-5">
                        <img src={Node} className="rounded h-24" alt={"Node logo"}/>
                        <H className="mt-4 p-4" variant={5} text="Node.js" />
                    </Card>
                    <Card className="flex flex-col items-center pt-5">
                        <img src={Yarn} className="rounded h-24" alt={"Yarn logo"}/>
                        <H className="mt-4 p-4" variant={5} text="Yarn" />
                    </Card>
                    <Card className="flex flex-col items-center pt-5">
                        <img src={Turbo} className="rounded h-24" alt={"Turbo logo"}/>
                        <H className="mt-4 p-4" variant={5} text="Turbo.repo" />
                    </Card>
                    <Card className="flex flex-col items-center pt-5">
                        <img src={ESLint} className="rounded h-24" alt={"ESLint logo"}/>
                        <H className="mt-4 p-4" variant={5} text="ESLint" />
                    </Card>
                    <Card className="flex flex-col items-center pt-5">
                        <img src={Prettier} className="rounded h-24" alt={"Discord logo"}/>
                        <H className="mt-4 p-4" variant={5} text="Prettier" />
                    </Card>
                    <Card className="flex flex-col items-center pt-5">
                        <img src={Docker} className="rounded h-24" alt={"Docker logo"}/>
                        <H className="mt-4 p-4" variant={5} text="Docker" />
                    </Card>
                    <Card className="flex flex-col items-center pt-5">
                        <img src={Postgres} className="rounded h-24" alt={"Postgresql logo"}/>
                        <H className="mt-4 p-4" variant={5} text="PostgreSQL" />
                    </Card>
                    <Card className="flex flex-col items-center pt-5">
                        <img src={Traefik} className="rounded h-24" alt={"Traefik logo"}/>
                        <H className="mt-4 p-4" variant={5} text="Traefik" />
                    </Card>
                    <Card className="flex flex-col items-center pt-5">
                        <img src={Turbo} className="rounded h-24" alt={"Turbo logo"}/>
                        <H className="mt-4 p-4" variant={5} text=".turbo" />
                    </Card>
                    <Card className="flex flex-col items-center pt-5">
                        <img src={Node} className="rounded h-24" alt={"Node logo"}/>
                        <H className="mt-4 p-4" variant={5} text="node_modules" />
                    </Card>
                    <Card className="flex flex-col items-center pt-5">
                        <img src={Re} className="rounded h-24" alt={"React logo"}/>
                        <H className="mt-4 p-4" variant={5} text="React Zoom-Pan-Pinch" />
                    </Card>
                    <Card className="flex flex-col items-center pt-5">
                        <img src={Re} className="rounded h-24" alt={"React logo"}/>
                        <H className="mt-4 p-4" variant={5} text="React Google Maps" />
                    </Card>
                </div>
            </div>
        </main>
    );
};

export default Credits;
