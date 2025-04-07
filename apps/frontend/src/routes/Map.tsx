import { FC } from 'react';
import H from '../components/H';
import PatriotPlace22 from '../assets/22PatriotPlace.svg';
import Directory from '../components/Directory';
import {HospitalLocation} from '../components/Directory';

const Map: FC = () => {
    function selectLocation(h: HospitalLocation) {
        console.log(h);
    }

    return (<main>
        <Directory onSelect={selectLocation}/>
        <H variant={4} className="text-center mt-5 mb-5" text="Map"/>
        <img
            src={PatriotPlace22}
            height={1000}
            width={1000}
            alt="Floor plan of hospital"
            className="m-auto"
        />
    </main>);
}

export default Map;
