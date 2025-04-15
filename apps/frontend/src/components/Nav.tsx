import { FC } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from './AuthContext';
import Logo from '../assets/logo.svg?react';
import { Home, Map, SquareMenu, CircleUser } from 'lucide-react';
import { useLoginForm } from './LoginForm';

const Nav: FC = () => {
    const { isAuthenticated, user } = useAuth();
    const { setLoginFormVisible } = useLoginForm();

    const a: string =
        'flex flex-col p-1 gap-0 rounded-lg items-center text-xs bg-accent-500 hover:bg-accent-600 active:bg-accent-700 transition-colors duration-200 sm:flex-row sm:p-2 sm:gap-1 sm:text-base';
    const centerA: string = a + ' grow basis-1/3 sm:grow-0';

    return (
        <nav
            className={`grid ${isAuthenticated ? 'grid-cols-[3fr_1fr]' : 'grid-cols-[2fr_1fr]'} p-1 gap-1 sticky top-0 z-10 font-bold text-white bg-accent-500 sm:grid-cols-[1fr_3fr_1fr] sm:p-2 sm:gap-2`}
        >
            <Link to="/" className="hidden justify-self-start sm:block">
                <Logo width={40} height={40} className="fill-nav-logo" />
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
                    <Link to="/requestdata" className={centerA}>
                        <SquareMenu />
                        <span>Requests</span>
                    </Link>
                )}
            </div>
            {isAuthenticated ? (
                <Link to="/user" className={`${a} sm:justify-self-end`}>
                    <CircleUser />
                    <span>{user?.firstName}</span>
                </Link>
            ) : (
                <div
                    className={`${a} sm:justify-self-end cursor-default`}
                    onClick={() => setLoginFormVisible(true)}
                >
                    <CircleUser />
                    <span>Login</span>
                </div>
            )}
        </nav>
    );
};

export default Nav;
