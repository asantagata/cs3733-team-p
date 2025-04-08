import { FC } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../assets/logo.svg';
import { Home, Map, SquareActivity, CircleUser, Sheet } from 'lucide-react';

const Nav: FC = () => {
    const a: string = 'flex p-2 gap-1 rounded-lg hover:bg-[#0002] transition-colors duration-100';

    return (
        <nav className="flex text-white p-2 gap-2 sticky top-0 bg-accent-500 border-b border-gray-200 font-bold z-100">
            <Link to="/">
                <img src={Logo} height={40} width={40} alt="logo" />
            </Link>
            <div className="m-auto flex gap-2">
                <Link to="/" className={a}>
                    <Home />
                    Home
                </Link>
                <Link to="/map" className={a}>
                    <Map />
                    Map
                </Link>
                {localStorage.getItem('loggedIn') == 'true' ? (
                    <Link to="/requests" className={a}>
                        <SquareActivity />
                        Requests
                    </Link>
                ) : (
                    <></>
                )}
                {localStorage.getItem('loggedIn') == 'true' ? (
                    <Link to="/directory/view" className={a}>
                        <Sheet />
                        CSV
                    </Link>
                ) : (
                    <></>
                )}
            </div>
            {localStorage.getItem('loggedIn') == 'true' ? (
                <Link to="/user" className={a}>
                    <CircleUser />
                    {localStorage.getItem('firstName')}
                </Link>
            ) : (
                <Link to="/login" className={a}>
                    <CircleUser />
                    Login
                </Link>
            )}
        </nav>
    );
};

export default Nav;
