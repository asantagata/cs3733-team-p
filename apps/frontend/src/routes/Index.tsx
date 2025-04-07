import { FC } from 'react';
import Splash2_Fade from '../assets/splash2-fade.jpg';
import H from '../components/H';
import Button from "../components/Button.tsx";
import { Link } from 'react-router-dom';

const Index: FC = () => (
    /*<main className="p-10 text-center">
        <H
            variant={2}
            text={`Welcome${
                localStorage.getItem('loggedIn') == 'true'
                    ? `, ${localStorage.getItem('firstName')}`
                    : ''
            }!`}
        />
        <p className="text-2xl mt-5">Use the buttons above to navigate the site.</p>
        <img className="m-auto mt-10 border-4" src={Splash2} alt="hopital" />
    </main>*/
    <main >
        <div className="z-5 relative h-[calc(100vh-57px)] w-full bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${Splash2_Fade})` }}>
            <div className="absolute inset-x-0 bottom-[23%] flex justify-center text-center text-accent-400">
                <H variant={1} text={'Welcome!'}></H>
            </div>
            <div className="absolute inset-x-0 bottom-[19%] flex justify-center text-center text-accent-300">
                <H variant={5} text={'Please use the button below to log in'}></H>
            </div>
            <div className="absolute inset-x-0 bottom-[13%] flex justify-center">
                <Link to="/login">
                    <Button type="button" variant="suggested" text="Log In to My Account" className="mt-4" />
                </Link>
            </div>
        </div>
    </main>
);

export default Index;
