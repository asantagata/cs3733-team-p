import { FC } from 'react';
import Splash from "../assets/splash.jpg";

const Index: FC = () => (
    <main>
            <div className="text-center">
                <h1 className="font-bold text-3xl m-5">Welcome!</h1>
                <p className="text-xl">Use the buttons above to navigate the site.</p>
                <img className="m-auto mt-10 border border-4" src = {Splash} alt="hopital"/>
        </div>
    </main>
);

export default Index;
