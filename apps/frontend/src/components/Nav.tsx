import { FC } from 'react';
import { Link } from 'react-router-dom';

const Nav: FC = () => {
    const a: string = 'p-2 rounded-md hover:bg-gray-600';

    return (
        <nav className="flex p-2 gap-2 bg-gray-500 text-white">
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
