import { FC } from 'react';
import Canvas from '../components/Canvas.tsx';
import H from '../components/H';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

const NotFound: FC = () => (
    <main className="flex flex-col h-[calc(100vh-114px)] p-10 gap-5 items-center justify-center text-center">
        <H variant={1} text="404" />
        <H variant={4} text="Page Not Found" />
        <p>The page you were looking for was not found.</p>
        <Link to="/">
            <Button variant="suggested" text="Home" className="cursor-pointer" />
        </Link>
    </main>
);

export default NotFound;
