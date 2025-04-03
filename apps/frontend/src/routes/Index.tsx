import { FC } from 'react';
import Splash from "../assets/splash.jpg";
import LoginForm from "../components/LoginForm.tsx";

const Index: FC = () => (
    <main>
            <div className="text-center">
                <h1 className="font-bold text-5xl m-5">Welcome{
                    localStorage.getItem("loggedIn") == 'true'
                        ? <span>, {localStorage.getItem("firstName")}</span>
                        : <span></span>
                }!</h1>
                <p className="text-2xl">Use the buttons above to navigate the site.</p>
                <img className="m-auto origin-top scale-200 mt-10 border-4" src = {Splash} alt="hopital"/>
        </div>
    </main>
);

export default Index;
