import { FC, ReactNode, useEffect, useState } from 'react';
import { APIProvider, Map, useMap } from '@vis.gl/react-google-maps';
import Route from './Route';
import RoutesApi, { ComputeRoutesOptions } from '../routes-api';
import GoogleMapDirections from './GoogleMapDirections.tsx';

interface Props {
    userLocation?: google.maps.LatLngLiteral;
    destinationLocation: google.maps.LatLngLiteral;
    routeOptions: ComputeRoutesOptions;
    travelMode: ComputeRoutesOptions['travelMode'];
    children?: ReactNode;
}

const GoogleMap: FC<Props> = ({ userLocation, destinationLocation, routeOptions, children }) => {
    const API_KEY: string = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
    const api_client = new RoutesApi(API_KEY);

    const [route, setRoute] = useState<google.maps.DirectionsRoute>();
    const [steps, setSteps] = useState<google.maps.DirectionsStep[]>([]);

    useEffect(() => {
        if (userLocation) {
            api_client.computeRoutes(userLocation, destinationLocation, routeOptions).then((res) => {
                // we're only interested in the first result for this case
                const [routeResult] = res.routes;
                console.log(res);
                // store in state and trigger rerendering
                setRoute(routeResult);
                console.log(routeResult);
                console.log(route);
                setSteps(routeResult.legs[0].steps);
            });
        }
    }, [userLocation, destinationLocation, routeOptions]);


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
                            route={route}
                            routeSteps={steps}
                            origin={userLocation}
                            destination={destinationLocation}
                        />
                        <div className='fixed inset-0 mt-20'>
                            <GoogleMapDirections
                                steps={steps}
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
