import { FC } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../assets/logo.svg?react';
import Button from './Button';
import { Home, Map, SquareMenu, CircleUser } from 'lucide-react';

const Nav: FC = () => {
    const a: string = 'flex p-2 gap-1 rounded-lg text-accent-500 hover:bg-accent-50 active:bg-accent-100 transition-colors duration-200 flex-col sm:flex-row text-xs sm:text-base';
    const userLoggedIn: boolean = localStorage.getItem('loggedIn') == 'true';
    const firstName: string | null = localStorage.getItem('firstName');
    const centerA: string = `sm:grow-0 grow ${userLoggedIn ? 'basis-1/3' : 'basis-1/2'}`

    return (
        <nav className={`flex grid ${userLoggedIn ? `grid-cols-[3fr_1fr]` : `grid-cols-[2fr_1fr]`} sm:grid-cols-[1fr_3fr_1fr] text-white p-2 gap-2 sticky top-0 bg-white border-b border-gray-200 font-bold z-10`}>
            <div className='hidden sm:block'>
                <Link to="/">
                    <Logo width={40} height={40} className="fill-accent-500" />
                </Link>
            </div>
            <div className="m-0 sm:m-auto flex gap-2">
                <Link to="/" className={`${a} ${centerA}`}>
                    <Home className='self-center' />
                    <span className='self-center'>Home</span>
                </Link>
                <Link to="/map" className={`${a} ${centerA}`}>
                    <Map className='self-center' />
                    <span className='self-center'>Map</span>
                </Link>
                {userLoggedIn ? (
                    <Link to="/requestdata" className={`${a} ${centerA}`}>
                        <SquareMenu className='self-center' />
                        <span className='self-center'>Requests</span>
                    </Link>
                ) : (
                    <></>
                )}
            </div>
            <div className='flex flex-col'>
                {userLoggedIn ? (
                    <Link to="/user" className={`${a} sm:self-end self-stretch`}>
                        <CircleUser className='self-center ' />
                        <span className='self-center'>{firstName}</span>
                    </Link>
                ) : (
                    <Link to="/login" className={`${a} sm:self-end self-stretch`}>
                        <Button variant="suggested" text="Login" className="cursor-pointer" />
                    </Link>
                )}
            </div>
        </nav>
    );
};

export default Nav;
