import { FC } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from './AuthContext';
import Logo from '../assets/logo.svg?react';
import { Home, Map, SquareMenu, CircleUser } from 'lucide-react';

const Nav: FC = () => {
    const { isAuthenticated, user } = useAuth();
    if (!isAuthenticated) return null;

    const a: string =
        'flex flex-col p-1 gap-0 rounded-lg items-center text-xs text-accent-500 hover:bg-accent-50 active:bg-accent-100 transition-colors duration-200 sm:flex-row sm:p-2 sm:gap-1 sm:text-base';
    const centerA: string = a + ' grow basis-1/3 sm:grow-0';

    return (
        <nav
            className={`grid grid-cols-[3fr_1fr] p-1 gap-1 sticky top-0 z-10 font-bold text-white bg-white border-b border-gray-200 sm:grid-cols-[1fr_3fr_1fr] sm:p-2 sm:gap-2`}
        >
            <Link to="/" className="hidden justify-self-start sm:block">
                <Logo width={40} height={40} className="fill-accent-500" />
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
                <Link to="/requestdata" className={centerA}>
                    <SquareMenu />
                    <span>Requests</span>
                </Link>
                <Link to="/directory/view" className={centerA}>
                    <SquareMenu />
                    <span>CSV</span>
                </Link>
            </div>
            <Link to="/user" className={`${a} sm:justify-self-end`}>
                <CircleUser />
                <span>{user?.firstName}</span>
            </Link>
        </nav>
    );
};

export default Nav;
