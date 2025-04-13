import { FC, useState, useEffect } from 'react';
import Directory, { HospitalLocation } from '../components/Directory';
import GoogleMap from '../components/GoogleMap.tsx';
import Canvas from '../components/Canvas';
import Button from '../components/Button.tsx';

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
            <Button
                type="button"
                variant="suggested"
                text="Switch Map"
                className={`absolute z-10 right-0 m-2`}
                onClick={() => setTabState(!tabState)}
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
