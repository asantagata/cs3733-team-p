import { FC } from 'react';
import Splash2 from '../assets/splash2.jpg';
import H from '../components/H';

const Index: FC = () => (
    <main className="p-10 text-center">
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
    </main>
);

export default Index;
