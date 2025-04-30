import { FC } from 'react';
import Card from '../components/Card.tsx';
import H from '../components/H.tsx';

import Fuller from '../assets/other-about-pics/Fuller Labs-locations-500x300 (1).jpg'
import CS from '../assets/other-about-pics/Screenshot from 2025-04-28 15-11-35.png'
import Wong from '../assets/other-about-pics/wwong2.jpg'

import Burke from '../assets/developer-pics/Burke-Jack.png';
import Corpuz from '../assets/developer-pics/Corpuz-Caleb.png';
import Dunn from '../assets/developer-pics/Dunn-Matt.png';
import Griffin from '../assets/developer-pics/Griffin-Ryan.png';
import MaiDo from '../assets/developer-pics/Do-Mai.png';
import Nicolas from '../assets/developer-pics/Nicolas-Michael.png';
import Pervelier from '../assets/developer-pics/Perveiler-Jack.png';
import Santagata from '../assets/developer-pics/Santagata-Alex.png';
import Shanbaum from '../assets/developer-pics/Shanbaum-Ethan.png';
import Tong from '../assets/developer-pics/Tong-Chris.png';

const About: FC = () => {

    return (
        <main className="text-center">
            <div>
                <H className="mt-4" variant={1} text="About" />
            </div>

            <div className="mt-10 px-50 grid grid-cols-3 gap-20">
                <Card className="p-5">
                    <img src={Fuller} className="rounded" alt="Fuller"/>
                    <H className="mt-4" variant={5} text="WPI Computer Science Department" />
                    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">WPI's Computer Science department is an incubator of interdisciplinary programs, such as in Artificial Intelligence, Bioinformatics and Computational Biology, Cyber Security, Data Science, Interactive Media and Game Development, Neuroscience, and Learning Sciences and Technology. Our faculty collaborate broadly to integrate computing across disciplinary boundaries.</p>
                </Card>

                <Card className="p-5">
                    <img src={CS} className="rounded" alt={"CS"}/>
                    <H className="mt-4" variant={5} text="CS3733-D25 Software Engineering" />
                    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">This course introduces the fundamental principles of software engineering. Modern software development techniques and life cycles are emphasized. Topics include requirements analysis and specification, analysis and design, architecture, implementation, testing and quality, configuration management, and project management</p>
                </Card>

                <Card className="p-5">
                    <img src={Wong} className="rounded" alt={"Wong"}/>
                    <H className="mt-4" variant={5} text="Prof. Wilson Wong" />
                    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Associate Professor of Teaching</p>
                </Card>
            </div>

            <div>
                <H className="mt-4" variant={3} text="Developers" />
            </div>

            <div className="my-10 px-50 grid grid-cols-5 gap-20">
                <Card className="p-5">
                    <img src={Burke} className="rounded" alt={"Burke"}/>
                    <H className="mt-4" variant={5} text="John Burke" />
                    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Algorithms</p>
                </Card>

                <Card className="p-5">
                    <img src={Corpuz} className="rounded" alt={"Corpuz"}/>
                    <H className="mt-4" variant={5} text="Caleb Corpuz" />
                    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Frontend Developer</p>
                </Card>

                <Card className="p-5">
                    <img src={Dunn} className="rounded" alt={"Dunn"}/>
                    <H className="mt-4" variant={5} text="Matthew Dunn" />
                    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Frontend Developer and Product
                        Owner</p>
                </Card>

                <Card className="p-5">
                    <img src={Griffin} className="rounded" alt={"Griffin"}/>
                    <H className="mt-4" variant={5} text="Ryan Griffin" />
                    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Frontend Developer and Assistant
                        Lead Software Engineer</p>
                </Card>

                <Card className="p-5">
                    <img src={MaiDo} className="rounded" alt={"Mai Do"}/>
                    <H className="mt-4" variant={5} text="Phuong Mai Do" />
                    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Backend Developer and Lead Software
                        Engineer</p>
                </Card>

                <Card className="p-5">
                    <img src={Nicolas} className="rounded" alt={"Nicolas"}/>
                    <H className="mt-4" variant={5} text="Michael Nicolas" />
                    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Frontend Developer and Scrum
                        Master</p>
                </Card>

                <Card className="p-5">
                    <img src={Pervelier} className="rounded" alt={"Pervelier"}/>
                    <H className="mt-4" variant={5} text="John Pervelier" />
                    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Algorithms and Documentation
                        Analyst</p>
                </Card>

                <Card className="p-5">
                    <img src={Santagata} className="rounded" alt={"Santagata"}/>
                    <H className="mt-4" variant={5} text="Alex Santagata" />
                    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Frontend Developer and Project
                        Manager</p>
                </Card>

                <Card className="p-5">
                    <img src={Shanbaum} className="rounded" alt={"Shanbaum"}/>
                    <H className="mt-4" variant={5} text="Ethan Shanbaum" />
                    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Backend Developer and Assistant
                        Lead Software Engineer</p>
                </Card>

                <Card className="p-5">
                    <img src={Tong} className="rounded" alt={"Tong"}/>
                    <H className="mt-4" variant={5} text="Zhongyi Tong" />
                    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Backend Developer</p>
                </Card>
            </div>

            <div className="my-10">
                <h5 className=" text-4xl font-black">And a special thank you to Brigham and Women’s Hospital and their
                    representative</h5>
                <h5 className="text-5xl font-black">Andrew Shinn</h5>
            </div>





        </main>
    )
        ;
};

export default About;
