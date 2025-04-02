import { FC } from 'react';
import { Link } from 'react-router-dom';
import PatriotPlace22 from '../assets/22PatriotPlace.svg';

const Map: FC = () => (
    <div className="p-10">
        <h1 className="font-bold text-xl">Map</h1>
        <img src={PatriotPlace22} height={1000} width={1000} alt="logo" />
        <p>
            If you would like to find a specific location, please refer to the{' '}
            <Link to="/map/directory" className="text-blue-500 underline hover:text-blue-700">
                Directory Page
            </Link>
            .
        </p>
    </div>
);

export default Map;