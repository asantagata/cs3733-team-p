import { FC } from 'react';
import { Link } from 'react-router-dom';
//import { useAuth } from './AuthContext';
import Logo from '../assets/logo.svg?react';
import { Home, Map, SquareMenu, CircleUser, MessageSquareText } from 'lucide-react';
// import { useLoginForm } from './LoginForm';
import { useAuth0 } from '@auth0/auth0-react';

const Nav: FC = () => {
    const { isAuthenticated, loginWithRedirect, isLoading, getAccessTokenSilently, user } =
        useAuth0();
    // const { setLoginFormVisible } = useLoginForm();

    const isStaff = user?.nickname === 'softengd25p' || user?.nickname === 'admind25p' || user?.nickname === 'staffd25p';

    const a: string =
        'flex flex-col p-1 gap-0 rounded-lg items-center text-xs hover:bg-accent-500 active:bg-accent-600 dark:hover:bg-accent-700 dark:active:bg-accent-800 transition-colors duration-200 sm:flex-row sm:p-2 sm:gap-1 sm:text-base';
    const centerA: string = a + ' grow basis-1/3 sm:grow-0';

    const handleLogin = async () => {
        try {
            await loginWithRedirect();
            const token = await getAccessTokenSilently();
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <nav
            className={`grid ${isAuthenticated ? 'grid-cols-[4fr_1fr]' : 'grid-cols-[2fr_1fr]'} p-1 gap-1 sticky top-0 z-10 font-bold text-white bg-accent-400 dark:bg-accent-600 sm:grid-cols-[1fr_4fr_1fr] sm:p-2 sm:gap-2`}
        >
            <Link to="/" className="hidden justify-self-start sm:block">
                <Logo width={40} height={40} className="fill-white" />
            </Link>
            <div className="flex gap-1 sm:gap-2 sm:mx-auto">
                <Link to="/" className={centerA}>
                    <Home />
                    <span>Home</span>
                </Link>
                <Link to="/map" className={centerA}>
                    <Map />
                    <span>Map</span>
                </Link>
                {isAuthenticated && (
                    <>
                    {isStaff && (
                        <Link to="/requestdata" className={centerA}>
                            <SquareMenu />
                            <span>Requests</span>
                        </Link>
                    )}
                        <Link to="/forum" className={centerA}>
                            <MessageSquareText />
                            <span>Forum</span>
                        </Link>
                    </>
                )}
            </div>
            {isAuthenticated && !isLoading ? (
                <Link to="/user" className={`${a} sm:justify-self-end`}>
                    <CircleUser />
                    <span>{user?.nickname}</span>
                </Link>
            ) : (
                <div
                    className={`${a} sm:justify-self-end cursor-default`}
                    onClick={() => handleLogin()}
                >
                    <CircleUser />
                    <span>Login</span>
                </div>
            )}
        </nav>
    );
};

export default Nav;
