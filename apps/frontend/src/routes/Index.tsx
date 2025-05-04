import { FC } from 'react';
import Splash from '../assets/splash2.jpg';
import H from '../components/H';
import Button from '../components/Button.tsx';
// import { useAuth } from '../components/AuthContext.tsx';
// import { useLoginForm } from '../components/LoginForm.tsx';
import Logo from '../assets/logo.svg?react';
import { useAuth0 } from '@auth0/auth0-react';
import { Link } from 'react-router-dom';

const Index: FC = () => {
    const { isAuthenticated, loginWithRedirect, getAccessTokenSilently, user } = useAuth0();
    // const { setLoginFormVisible } = useLoginForm();

    const handleLogin = async () => {
        try {
            await loginWithRedirect();
            const token = await getAccessTokenSilently();
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <main className="text-center relative overflow-hidden h-[calc(100vh-56px)]">
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat animate-[zoom-out_10s_ease-out]"
                style={{
                    backgroundImage: `url(${Splash})`,
                }}
            />
            <div className="absolute w-full h-32 bg-gradient-to-b from-black/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent" />
            <H
                className="absolute w-full p-6 text-accent-50"
                variant={5}
                text="This website is a term project exercise for WPI CS 3733 Software Engineering (Prof. Wong) and is not to be confused with the actual Brigham & Women’s Hospital website."
            />
            <div className="absolute inset-0 flex flex-col items-center justify-end pb-[10%]">
                <Logo
                    className="fill-accent-50 opacity-0 animate-[slide-up-fade-in_0.8s_ease-out_forwards]"
                    width={150}
                    height={150}
                />
                <H
                    className="text-accent-100 opacity-0 animate-[slide-up-fade-in_0.8s_ease-out_0.2s_forwards]"
                    variant={1}
                    text={`Welcome${isAuthenticated ? ', ' + user?.nickname : ''}!`}
                ></H>
                <H
                    className="text-accent-50 mt-6 opacity-0 animate-[slide-up-fade-in_0.8s_ease-out_0.4s_forwards]"
                    variant={4}
                    text={'Mass General Brigham'}
                ></H>
                {!isAuthenticated && (
                    <Button
                        className="mt-8 opacity-0 animate-[slide-up-fade-in_0.8s_ease-out_0.6s_forwards]"
                        type="button"
                        variant="suggested"
                        rounded={true}
                        text="Log In to My Account"
                        onClick={() => handleLogin()}
                    />
                )}
            </div>

            <footer className="absolute inset-x-0 bottom-0  rounded-lg shadow-sm m-4">
                <div className="w-full mx-auto max-w-screen-xl p-4 md:flex md:items-center md:justify-between">
                    <span className="text-sm text-accent-50 sm:text-center">
                        The Brigham & Women’s Hospital maps and data used in this application are
                        copyrighted and provided for the sole use of educational purposes.
                    </span>
                    <ul className="flex flex-wrap items-center mt-3 text-sm font-medium text-accent-50 sm:mt-0">
                        <li>
                            <Link to="/about" className="hover:underline me-4 md:me-6">
                                About
                            </Link>
                        </li>
                        <li>
                            <Link to="/credits" className="hover:underline me-4 md:me-6">
                                Credits
                            </Link>
                        </li>
                    </ul>
                </div>
            </footer>
        </main>
    );
};

export default Index;
