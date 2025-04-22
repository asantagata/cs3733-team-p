import { FC } from 'react';
import Splash from '../assets/splash2.jpg';
import H from '../components/H';
import Button from '../components/Button.tsx';
import { useAuth } from '../components/AuthContext.tsx';
import { useLoginForm } from '../components/LoginForm.tsx';
import Logo from '../assets/logo.svg?react';

const Index: FC = () => {
    const { isAuthenticated, user } = useAuth();
    const { setLoginFormVisible } = useLoginForm();

    return (
        <main className="text-center">
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${Splash})` }}
            />
            <div className="absolute top-14 left-0 w-full h-22 bg-gradient-to-b from-black/70 to-transparent z-10" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/100 via-black/50 to-transparent" />
            <div className="absolute inset-0 flex flex-col items-center justify-end pb-[9%]">
                <div className="absolute top-12 left-0 w-full flex justify-center z-20 drop-shadow-md">
                    <H
                        className="text-accent-50 mt-6"
                        variant={6}
                        text={
                            'This web application is strictly a CS3733-D25 Software Engineering class project for Prof. Wilson Wong at WPI'
                        }
                    ></H>
                </div>
                <Logo width={150} height={150} className="fill-accent-50" />
                <H
                    className="text-accent-50"
                    variant={1}
                    text={`Welcome${isAuthenticated ? ', ' + user?.firstName : ''}!`}
                ></H>
                <H className="text-accent-50 mt-6" variant={4} text={'Mass General Brigham'}></H>
                {!isAuthenticated && (
                    <Button
                        className="mt-8"
                        type="button"
                        variant="suggested"
                        rounded={true}
                        text="Log In to My Account"
                        onClick={() => setLoginFormVisible(true)}
                    />
                )}
            </div>
        </main>
    );
};

export default Index;
