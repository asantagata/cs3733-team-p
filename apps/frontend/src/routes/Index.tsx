import { FC } from 'react';
import Splash from '../assets/splash2.jpg';
import H from '../components/H';
import Button from '../components/Button.tsx';
// import { useAuth } from '../components/AuthContext.tsx';
// import { useLoginForm } from '../components/LoginForm.tsx';
import Logo from '../assets/logo.svg?react';
import { useAuth0 } from '@auth0/auth0-react';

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
        <main className="text-center">
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat animate-[zoom-out_10s_ease-out]"
                style={{
                    backgroundImage: `url(${Splash})`,
                }}
            />
            <div className="absolute top-14 w-full h-32 bg-gradient-to-b from-black/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent" />
            <H
                className="absolute top-12 w-full mt-6 text-accent-50"
                variant={5}
                text="This web application is strictly a CS3733-D25 Software Engineering class project for Prof. Wilson Wong at WPI"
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
                    text={`Welcome${isAuthenticated ? ', ' + user?.firstName : ''}!`}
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
        </main>
    );
};

export default Index;
