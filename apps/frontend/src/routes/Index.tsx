import { FC } from 'react';
import Splash from '../assets/splash2.jpg';
import H from '../components/H';
import Button from "../components/Button.tsx";
import { Link } from 'react-router-dom';

const Index: FC = () => (
    <main >
        <div className="z-5 relative h-[calc(100vh-57px)] w-full">
            <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${Splash})` }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/100 via-black/50 to-transparent" />
            <div className="absolute inset-0 flex flex-col items-center justify-end pb-[7.5%] gap-6">
                <div className="text-center text-accent-400">
                    <H variant={1} text={`Welcome${localStorage.getItem('loggedIn') == 'true' ? `, ${localStorage.getItem('firstName')}`: ''}!`}></H>
                </div>
                <div className="text-center text-accent-300">
                    <H variant={5} text={'Please use the button below to log in'}></H>
                </div>
                <div className="mt-2">
                    <Link to="/login">
                        <Button type="button" variant="suggested" text="Log In to My Account" />
                    </Link>
                </div>
            </div>
        </div>
    </main>
);

export default Index;

