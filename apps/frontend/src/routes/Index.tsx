import { FC, useState } from 'react';
import Splash from '../assets/splash2.jpg';
import H from '../components/H';
import Button from '../components/Button.tsx';
import { useAuth } from '../components/AuthContext.tsx';
import LoginForm from '../components/LoginForm.tsx';
import Logo from '../assets/logo.svg?react';

const Index: FC = () => {
    const { isAuthenticated, user } = useAuth();
    const [showingForm, setShowingForm] = useState(false);

    return (
        <main className="text-center">
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${Splash})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/100 via-black/50 to-transparent" />
            <div className="absolute inset-0 flex flex-col items-center justify-end pb-[9%]">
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
                        onClick={() => setShowingForm(true)}
                    />
                )}
            </div>
            {showingForm && (
                <div className="bg-black/40 fixed top-0 z-10 w-full h-full flex items-center justify-center">
                    <LoginForm
                        onCancel={() => {
                            setShowingForm(false);
                        }}
                    />
                </div>
            )}
        </main>
    );
};

export default Index;
