import { FC, useState, useEffect } from 'react';
import { APIProvider, Map as GoogleMap, Marker } from '@vis.gl/react-google-maps';
import Directory, { HospitalLocation } from '../components/Directory';
import PatriotPlace20 from '../assets/20PatriotPlace.svg';
import PatriotPlace22 from '../assets/22PatriotPlace.svg';

const Map: FC = () => {
    function selectLocation(h: HospitalLocation) {
        console.log(h);
    }

    const hospital = {
        lat: 42.09280488166205,
        lng: -71.26650065521626,
    };

    const [userLocation, setUserLocation] = useState(hospital);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setUserLocation({
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                    });
                    setLoading(false);
                },
                (error) => {
                    setLoading(false);
                }
            );
        } else {
            setLoading(false);
        }
    }, []);

    return (
        <main className="flex">
            <Directory onSelect={selectLocation} />
            <APIProvider apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
                {loading ? (
                    <div className="w-4/5 h-[calc(100vh-57px)] flex justify-center items-center">
                        <p>Loading map...</p>
                    </div>
                ) : (
                    <GoogleMap
                        className="w-4/5 h-[calc(100vh-57px)]"
                        mapId={import.meta.env.VITE_GOOGLE_MAPS_ID}
                        gestureHandling={'greedy'}
                        // disableDefaultUI={true}
                        defaultZoom={19}
                        defaultCenter={userLocation}
                    >
                        <Marker position={userLocation} />
                        <Marker position={hospital} />
                    </GoogleMap>
                )}
            </APIProvider>
        </main>
    );
};

export default Map;
