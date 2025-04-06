import { FC } from 'react';
import { Link } from 'react-router-dom';
import H from '../components/H';
import PatriotPlace22 from '../assets/22PatriotPlace.svg';

const Map: FC = () => (
    <main>
        <H variant={4} className="text-center mt-5 mb-5" text="Map" />
        <img
            src={PatriotPlace22}
            height={1000}
            width={1000}
            alt="Floor plan of hospital"
            className="m-auto"
        />
        <p className="mt-5 text-2xl text-center p-5">
            If you would like to find a specific location, please refer to the{' '}
            <Link to="/map/directory" className="text-blue-500 underline hover:text-blue-700">
                Directory Page
            </Link>
            .
        </p>
    </main>
);

export default Map;
