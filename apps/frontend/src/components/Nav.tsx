import { FC } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../assets/logo.svg';
import { Home, Map, SquareActivity, SquareMenu, CircleUser } from 'lucide-react';

const Nav: FC = () => {
    const a: string = 'flex p-2 gap-1 rounded-lg hover:bg-[#0002] transition-colors duration-100 flex-col sm:flex-row text-xs sm:text-base';
    const userLoggedIn: boolean = localStorage.getItem('loggedIn') == 'true';
    const firstName: string | null = localStorage.getItem('firstName');
    const centerA: string = `sm:grow-0 grow ${userLoggedIn ? 'basis-1/3' : 'basis-1/2'}`

    return (
        <nav className={`flex grid ${userLoggedIn ? `grid-cols-[3fr_1fr]` : `grid-cols-[2fr_1fr]`} sm:grid-cols-[1fr_3fr_1fr] text-white p-2 gap-2 sticky top-0 bg-accent-500 border-b border-gray-200 font-bold z-10`}>
            <div className='min-w-[40px] hidden sm:block'>
                <Link to="/">
                    <img src={Logo} height={40} width={40} alt="logo" />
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
                        <CircleUser className='self-center' />
                        <span className='self-center'>Login</span>
                    </Link>
                )}
            </div>
        </nav>
    );
};

export default Nav;