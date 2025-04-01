import { FC } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../images/brigham-and-womens-hospital-logo.png';

const Nav: FC = () => {
    const a: string = 'p-2 rounded-md hover:bg-gray-200';

    return (
        <nav className="border-b border-black flex p-2 gap-2 bg-white text-blue-800 font-bold">
            <Link to="/" className={a}>
                <img src={Logo} alt="logo" />
            </Link>
            <Link to="/" className={a}>
                Home
            </Link>
            <Link to="/map" className={a}>
                Map
            </Link>
            <Link to="/requests" className={a}>
                Requests
            </Link>
            <Link to="/user" className={a}>
                User
            </Link>
        </nav>
    );
};

export default Nav;
