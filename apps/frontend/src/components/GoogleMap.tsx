import { FC, ReactNode, useEffect, useState } from 'react';
import { APIProvider, Map } from '@vis.gl/react-google-maps';
import Route from './Route';
import RoutesApi from '../routes-api';
import { RoutesOptions, Route as RouteType, RoutesApiResponse, RouteStep } from '../google-maps';
import Directions from './Directions.tsx';

interface Props {
    userLocation?: google.maps.LatLngLiteral;
    destinationLocation: google.maps.LatLngLiteral;
    routesOptions: RoutesOptions;
    children?: ReactNode;
    destinationName: string;
}

const GoogleMap: FC<Props> = ({
    userLocation,
    destinationLocation,
    routesOptions,
    children,
    destinationName,
}) => {
    const MAP_ID = import.meta.env.VITE_GOOGLE_MAPS_ID;
    const API_KEY: string = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
    const api_client = new RoutesApi(API_KEY);

    const [route, setRoute] = useState<RouteType>();
    const [steps, setSteps] = useState<RouteStep[]>([]);

    useEffect(() => {
        if (userLocation) {
            api_client
                .computeRoutes(userLocation, destinationLocation, routesOptions)
                .then((res: RoutesApiResponse) => {
                    // we're only interested in the first result for this case
                    if (res.routes) {
                        const routeResult = res.routes[0];
                        // store in state and trigger rerendering
                        setRoute(routeResult);
                        setSteps(routeResult.legs[0].steps);
                    }
                });
        }
    }, [userLocation, destinationLocation, routesOptions]);

    return (
        <APIProvider apiKey={API_KEY}>
            <Map
                className="w-full h-[calc(100vh-57px)]"
                mapId={MAP_ID}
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
                        <Directions steps={[
                            ...steps.map((x) =>
                                x.navigationInstruction
                                    ? x.navigationInstruction.instructions + '. '
                                    : 'Continue to the next point. '
                            ),
                            `Arrive at ${destinationName}.`,
                        ]} />
                    </>
                )}
                {children}
            </Map>
        </APIProvider>
    );
};

export default GoogleMap;
