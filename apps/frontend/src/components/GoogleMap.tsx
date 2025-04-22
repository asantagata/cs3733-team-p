import { FC, ReactNode } from 'react';
import { APIProvider, Map } from '@vis.gl/react-google-maps';
import Route from './Route';
import RoutesApi, { ComputeRoutesOptions } from '../routes-api';
import GoogleMapDirections from './GoogleMapDirections.tsx';

interface Props {
    userLocation?: google.maps.LatLngLiteral;
    destinationLocation: google.maps.LatLngLiteral;
    travelMode: ComputeRoutesOptions['travelMode'];
    children?: ReactNode;
}

const GoogleMap: FC<Props> = ({ userLocation, destinationLocation, travelMode, children }) => {
    const API_KEY: string = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
    const api_client = new RoutesApi(API_KEY);

    return (
        <APIProvider apiKey={API_KEY}>
            <Map
                className="w-full h-[calc(100vh-57px)]"
                mapId={import.meta.env.VITE_GOOGLE_MAPS_ID}
                gestureHandling={'greedy'}
                disableDefaultUI={true}
                defaultZoom={18}
                defaultCenter={userLocation ? userLocation : destinationLocation}
            >
                {userLocation && (
                    <>
                        <Route
                            apiClient={api_client}
                            origin={userLocation}
                            destination={destinationLocation}
                            routeOptions={{
                                units: 'IMPERIAL',
                                travelMode: travelMode,
                            }}
                        />
                        <div className='fixed inset-0 z-10 mt-20'>
                            <GoogleMapDirections
                                apiClient={api_client}
                                origin={userLocation}
                                destination={destinationLocation}
                            />
                        </div>
                    </>
                )}
                {children}
            </Map>
        </APIProvider>
    );
};

export default GoogleMap;
