import { FC, useState } from 'react';
import Card from '../components/Card.tsx';
import H from '../components/H.tsx';
import Virus from '../assets/game/virus.png';
import { Link } from 'react-router-dom'

import Fuller from '../assets/other-about-pics/Fuller Labs-locations-500x300 (1).jpg'
import CS from '../assets/other-about-pics/Screenshot from 2025-04-28 15-11-35.png'
import Wong from '../assets/other-about-pics/wwong2.jpg'

import Burke from '../assets/developer-pics/Burke-Jack.png';
import Corpuz from '../assets/developer-pics/Corpuz-Caleb.png';
import Dunn from '../assets/developer-pics/Dunn-Matt.png';
import Griffin from '../assets/developer-pics/Griffin-Ryan.png';
import MaiDo from '../assets/developer-pics/Do-Mai.png';
import Nicolas from '../assets/developer-pics/Nicolas-Michael.png';
import Perveiler from '../assets/developer-pics/Perveiler-Jack.png';
import Santagata from '../assets/developer-pics/Santagata-Alex.png';
import Shanbaum from '../assets/developer-pics/Shanbaum-Ethan.png';
import Tong from '../assets/developer-pics/Tong-Chris.png';

const About: FC = () => {
    const [burkeQuote, setBurkeQuote] = useState(false);
    const [corpuzQuote, setCorpuzQuote] = useState(false);
    const [dunnQuote, setDunnQuote] = useState(false);
    const [griffinQuote, setGriffinQuote] = useState(false);
    const [maiDoQuote, setMaiDoQuote] = useState(false);
    const [nicolasQuote, setNicolasQuote] = useState(false);
    const [perveilerQuote, setPerveilerQuote] = useState(false);
    const [santagataQuote, setSantagataQuote] = useState(false);
    const [shanbaumQuote, setShanbaumQuote] = useState(false);
    const [tongQuote, setTongQuote] = useState(false);
    const [wongQuote, setWongQuote] = useState(false);

    return (
        <main className="text-center">
            <div>
                <H className="mt-4" variant={1} text="About" />
            </div>

            <div className="mt-10 px-50 grid grid-cols-3 gap-20">
                <div>
                <Card className="p-5">
                    <img src={Fuller} className="rounded" alt="Fuller" />
                    <H className="mt-4" variant={5} text="WPI Computer Science Department" />
                    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                        WPI's Computer Science department is an incubator of interdisciplinary
                        programs, such as in Artificial Intelligence, Bioinformatics and
                        Computational Biology, Cyber Security, Data Science, Interactive Media and
                        Game Development, Neuroscience, and Learning Sciences and Technology. Our
                        faculty collaborate broadly to integrate computing across disciplinary
                        boundaries.
                    </p>
                </Card>
                </div>

                <div>
                <Card className="p-5">
                    <img src={CS} className="rounded" alt={'CS'} />
                    <H className="mt-4" variant={5} text="CS3733-D25 Software Engineering" />
                    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                        This course introduces the fundamental principles of software engineering.
                        Modern software development techniques and life cycles are emphasized.
                        Topics include requirements analysis and specification, analysis and design,
                        architecture, implementation, testing and quality, configuration management,
                        and project management
                    </p>
                </Card>
                </div>

                <div>
                <Card className="p-5">
                    {!wongQuote ? (<div id="Wong-quote"></div>) : (<div id="Wong-quote"><b><q>A good teacher can teach students subject matter. A great teacher teaches students how to learn.</q></b></div>)}
                    <button>
                        <img src={Wong} className="rounded" alt={'Wong'} onClick={() => {
                            if (!wongQuote) {setWongQuote(true);}
                            else {setWongQuote(false);}
                        }}/>
                    </button>
                    <H className="mt-4" variant={5} text="Prof. Wilson Wong" />
                    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                        Associate Professor of Teaching
                    </p>
                </Card>
                </div>
            </div>

            <div>
                <H className="mt-4" variant={3} text="Developers" />
            </div>

            <div className="my-10 px-50 grid grid-cols-5 gap-10">
                <div>
                    {!burkeQuote ? (<div id="Burke-quote"></div>) : (<div id="Burke-quote"><b><q>I'm only getting by by the skin of my teeth, and teeth don't even have skin, that's how you know it’s messed up.</q> -Technoblade</b></div>)}
                    <Card className="p-5">
                        <button>
                            <img src={Burke} className="rounded" alt={'Burke'} onClick={() => {
                                if (!burkeQuote) {setBurkeQuote(true);}
                                else {setBurkeQuote(false);}
                            }}
                            />
                        </button>
                        <H className="mt-4" variant={5} text="John Burke" />
                        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                            Algorithms
                        </p>
                    </Card>
                </div>

                <div>
                    {!corpuzQuote ? (<div id="Corpuz-quote"></div>) : (<div id="Corpuz-quote"><b><q>I try not to think. It interferes with being nuts</q> -Leo Valdez</b></div>)}
                    <Card className="p-5">
                        <button>
                            <img src={Corpuz} className="rounded" alt={'Corpuz'} onClick={() => {
                                if (!corpuzQuote) {setCorpuzQuote(true);}
                                else {setCorpuzQuote(false);}
                            }}
                            />
                        </button>
                        <H className="mt-4" variant={5} text="Caleb Corpuz" />
                        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                            Frontend Developer
                        </p>
                    </Card>
                </div>

                <div>
                    {!dunnQuote ? (<div id="Dunn-quote"></div>) : (
                        <div id="Dunn-quote" >
                            <b>
                                <q>I've seen things you people wouldn't believe. Attack ships on fire off the shoulder of Orion. I watched C-beams glitter in the dark near the Tannhäuser Gate. All those moments will be lost in time, like tears in rain.</q>
                                - Roy Batty, Blade Runner</b> <br/>
                           <div className="flex justify-center">
                               <Link to="/game" className="">
                                <span>
                                    <img src={Virus} alt="Virus"/>
                                </span>
                               </Link>
                           </div>
                        </div>)}
                    <Card className="p-5">
                        <button>
                            <img src={Dunn} className="rounded" alt={'Dunn'} onClick={() => {
                                if (!dunnQuote) {setDunnQuote(true);}
                                else {setDunnQuote(false);}
                            }}
                            />
                        </button>
                        <H className="mt-4" variant={5} text="Matthew Dunn" />
                        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                            Frontend Developer and Product Owner
                        </p>
                    </Card>
                </div>

                <div>
                    {!griffinQuote ? (<div id="Griffin-quote"></div>) : (<div id="Griffin-quote"><b><q>You gotta water your plants. Nobody can water them for you.</q> - DJ Khaled</b></div>)}
                    <Card className="p-5">
                        <button>
                            <img src={Griffin} className="rounded" alt={'Griffin'} onClick={() => {
                                if (!griffinQuote) {setGriffinQuote(true);}
                                else {setGriffinQuote(false);}
                            }}
                            />
                        </button>
                        <H className="mt-4" variant={5} text="Ryan Griffin" />
                        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                            Frontend Developer and Assistant Lead Software Engineer
                        </p>
                    </Card>
                </div>

                <div>
                    {!maiDoQuote ? (<div id="MaiDo-quote"></div>) : (<div id="MaiDo-quote"><b><q>One must live before one can write.</q> - Nguyen Tuan</b></div>)}
                    <Card className="p-5">
                        <button>
                            <img src={MaiDo} className="rounded" alt={'Mai Do'} onClick={() => {
                                if (!maiDoQuote) {setMaiDoQuote(true);}
                                else {setMaiDoQuote(false);}
                            }}
                            />
                        </button>
                        <H className="mt-4" variant={5} text="Phuong Mai Do" />
                        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                            Backend Developer and Lead Software Engineer
                        </p>
                    </Card>
                </div>

                <div>
                    {!nicolasQuote ? (<div id="Nicolas-quote"></div>) : (<div id="Nicolas-quote"><b><q>I did a thing!</q> - Jeremy Clarkson</b></div>)}
                    <Card className="p-5">
                        <button>
                            <img src={Nicolas} className="rounded" alt={'Nicolas'} onClick={() => {
                                if (!nicolasQuote) {setNicolasQuote(true);}
                                else {setNicolasQuote(false);}
                            }}
                            />
                        </button>
                        <H className="mt-4" variant={5} text="Michael Nicolas" />
                        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                            Frontend Developer and Scrum Master
                        </p>
                    </Card>
                </div>

                <div>
                    {!perveilerQuote ? (<div id="Perveiler-quote"></div>) : (<div id="Perveiler-quote"><b><q>My name is Ozymandias, King of Kings;
                        Look on my Works, ye Mighty, and despair!</q></b></div>)}
                    <Card className="p-5">
                        <button>
                            <img src={Perveiler} className="rounded" alt={'Perveiler'} onClick={() => {
                                if (!perveilerQuote) {setPerveilerQuote(true);}
                                else {setPerveilerQuote(false);}
                            }}
                            />
                        </button>
                        <H className="mt-4" variant={5} text="John Perveiler" />
                        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                            Algorithms and Documentation Analyst
                        </p>
                    </Card>
                </div>

                <div>
                    {!santagataQuote ? (<div id="Santagata-quote"></div>) : (<div id="Santagata-quote"><b><q>My Final Hater has Perished. 🍾</q> - dril</b></div>)}
                    <Card className="p-5">
                        <button>
                            <img src={Santagata} className="rounded" alt={'Santagata'} onClick={() => {
                                if (!santagataQuote) {setSantagataQuote(true);}
                                else {setSantagataQuote(false);}
                            }}
                            />
                        </button>
                        <H className="mt-4" variant={5} text="Alex Santagata" />
                        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                            Frontend Developer and Project Manager
                        </p>
                    </Card>
                </div>

                <div>
                    {!shanbaumQuote ? (<div id="Shanbaum-quote"></div>) : (<div id="Shanbaum-quote"><b><q>We can draw lessons from the past, but we cannot live in it.</q> - LBJ</b></div>)}
                    <Card className="p-5">
                        <button>
                            <img src={Shanbaum} className="rounded" alt={'Shanbaum'} onClick={() => {
                                if (!shanbaumQuote) {setShanbaumQuote(true);}
                                else {setShanbaumQuote(false);}
                            }}
                            />
                        </button>
                        <H className="mt-4" variant={5} text="Ethan Shanbaum" />
                        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                            Backend Developer and Assistant Lead Software Engineer
                        </p>
                    </Card>
                </div>

                <div>
                    {!tongQuote ? (<div id="Tong-quote"></div>) : (<div id="Tong-quote"><b><q>I can do all things</q> - Stephen Curry</b></div>)}
                    <Card className="p-5">
                        <button>
                            <img src={Tong} className="rounded" alt={'Tong'} onClick={() => {
                                if (!tongQuote) {setTongQuote(true);}
                                else {setTongQuote(false);}
                            }}
                            />
                        </button>
                        <H className="mt-4" variant={5} text="Zhongyi Tong" />
                        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                            Backend Developer
                        </p>
                    </Card>
                </div>
            </div>

            <div className="my-10">
                <h5 className=" text-4xl font-black">
                    And a special thank you to Brigham and Women’s Hospital and their representative
                </h5>
                <h5 className="text-5xl font-black">Andrew Shinn</h5>
            </div>
        </main>
    );
};

export default About;
