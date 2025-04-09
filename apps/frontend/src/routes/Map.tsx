import { FC, useState, useEffect } from 'react';
import { APIProvider, Map as GoogleMap } from '@vis.gl/react-google-maps';
import { RoutesApi } from '../routes-api';
import Route from '../components/Route';
import Directory, { HospitalLocation } from '../components/Directory';
import Button from '../components/Button.tsx';
import Canvas from '../components/Canvas';

const Map: FC = () => {
    const [routeName, setRouteName] = useState('');

    function selectLocation(h: HospitalLocation) {
        const is22: boolean = (h.building == '22 Patriot Place');
        const isLeft: boolean = (h.side == null || h.side.toUpperCase().charAt(0) == 'L');

        const route: string = (is22 ? '22' : (isLeft ? '20L' : '20R'));

        setRouteName(route);
    }

    const hospitalLocation = {
        lat: 42.0922265,
        lng: -71.2665491,
    };

    const [tabState, setTabState] = useState(true);
    const [userLocation, setUserLocation] = useState(hospitalLocation);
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

    const API_KEY: string = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
    const api_client = new RoutesApi(API_KEY);

    return (
        <main className="flex">
            <Directory onSelect={selectLocation} />
            <Button
                type="button"
                variant="suggested"
                text="Switch Map"
                className={`fixed right-0 my-2.5 ${tabState ? 'mx-15' : 'mx-2.5'} z-20`}
                onClick={() => setTabState(!tabState)}
            />
            {tabState ? (
                <APIProvider apiKey={API_KEY}>
                    {loading ? (
                        <p className="w-4/5 h-[calc(100vh-57px)] flex justify-center items-center">
                            Loading map...
                        </p>
                    ) : (
                        <GoogleMap
                            className="w-4/5 h-[calc(100vh-57px)]"
                            mapId={import.meta.env.VITE_GOOGLE_MAPS_ID}
                            gestureHandling={'greedy'}
                            defaultZoom={19}
                            defaultCenter={userLocation}
                        >
                            <Route
                                apiClient={api_client}
                                origin={userLocation}
                                destination={hospitalLocation}
                                routeOptions={{
                                    computeAlternativeRoutes: false,
                                    units: 'IMPERIAL',
                                }}
                            />
                        </GoogleMap>
                    )}
                </APIProvider>
            ) : (
                <div className='bg-[#C3F1D5] w-full'>
                    <div className='mx-auto my-0 w-fit'>
                        <Canvas routeName={routeName} key={routeName} />
                    </div>
                </div>
            )}
        </main>
    );
};

export default Map;
