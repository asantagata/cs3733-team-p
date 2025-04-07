import { FC } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../assets/logo.svg?react';
import Button from './Button';
import { Home, Map, SquareMenu, CircleUser } from 'lucide-react';

const Nav: FC = () => {
    const a: string =
        'flex p-2 gap-1 rounded-lg text-accent-500 hover:bg-accent-50 active:bg-accent-100 transition-colors duration-200';

    return (
        <nav className="flex p-2 gap-2 sticky top-0 z-10 bg-white border-b border-gray-200 font-bold">
            <Link to="/">
                <Logo width={40} height={40} className="fill-accent-500" />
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
                    <Link to="/requestdata" className={a}>
                        <SquareMenu />
                        Requests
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
                <Link to="/login">
                    <Button variant="suggested" text="Login" className="cursor-pointer" />
                </Link>
            )}
        </nav>
    );
};

export default Nav;
