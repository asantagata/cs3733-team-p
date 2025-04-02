import { FC } from 'react';
import { Link } from 'react-router-dom';

const Map: FC = () => (
    <div className="p-10">
        <h1 className="font-bold text-xl">Map</h1>
        <p>Hello World! Image goes here</p>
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
