import { FC, useState, useEffect } from 'react';
import Directory, { HospitalLocation } from '../components/Directory';
import GoogleMap from '../components/GoogleMap.tsx';
import MapButton from '../components/MapButton.tsx';
import Canvas from '../components/Canvas';

const Map: FC = () => {
    const [destinationNodeID, setDestinationNodeID] = useState<number>(-1);

    function selectLocation(h: HospitalLocation) {
        console.log(h);
        setDestinationNodeID(h.node_id);
    }

    const [tabState, setTabState] = useState(true);

    const [hospitalLocation, setHospitalLocation] = useState<google.maps.LatLngLiteral>({
        lat: 42.0922265,
        lng: -71.2665491,
    });

    const [userLocation, setUserLocation] = useState<google.maps.LatLngLiteral>(hospitalLocation);

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((position) => {
                setUserLocation({
                    lat: position.coords.latitude,
                    lng: position.coords.longitude,
                });
            });
        }
    }, []);

    return (
        <main className="flex">
            <Directory onSelect={selectLocation} />
            <MapButton
                text1="Map"
                text2="Hospital Map"
                className1={`${tabState ? 'mx-2.5' : 'mx-2.5 font-medium'}`}
                className2={`${tabState ? 'mx-2.5 font-medium' : 'mx-2.5'}`}
                onClick1={() => setTabState(true)}
                onClick2={() => setTabState(false)}
            />
                {tabState ? (
                <GoogleMap
                    userLocation={userLocation}
                    destinationLocation={hospitalLocation}
                    travelMode="DRIVE"
                />
            ) : (
                <div className="bg-[#C3F1D5] w-full">
                    <div className="mx-auto my-0 w-fit">
                        <Canvas destinationNodeID={destinationNodeID} />
                    </div>
                </div>
            )}
        </main>
    );
};

export default Map;
