import { FC, useState, useEffect } from 'react';
import Directory, { HospitalLocation } from '../components/Directory';
import GoogleMap from '../components/GoogleMap.tsx';
import MapButton from '../components/MapButton.tsx';
import Canvas from '../components/Canvas';

const Map: FC = () => {
    const [routeName, setRouteName] = useState('');

    function selectLocation(h: HospitalLocation) {
        const is22: boolean = h.building == '22 Patriot Place';
        const isLeft: boolean = h.side == null || h.side.toUpperCase().charAt(0) == 'L';

        const route: string = is22 ? '22' : isLeft ? '20L' : '20R';

        setRouteName(route);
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
                text2="Floor Plan"
                className1={`fixed right-26 my-2.5 ${tabState ? 'mx-15' : 'mx-2.5 font-medium'} z-20`}
                className2={`fixed right-0 my-2.5 ${tabState ? 'mx-15 font-medium' : 'mx-2.5'} z-20`}
                onClick1={() => setTabState(true)}
                onClick2={() => setTabState(false)}
                background={`fixed w-44.5 h-10 bg-accent-500 p-6 rounded-lg shadow-lg fixed right-0 my-1.5 z-10 ${tabState ? 'mx-14' : 'mx-1.5'}`}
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
                        <Canvas routeName={routeName} key={routeName} />
                    </div>
                </div>
            )}
        </main>
    );
};

export default Map;
