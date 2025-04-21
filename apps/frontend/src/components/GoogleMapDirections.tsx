import { FC, useEffect, useState } from 'react';
import RoutesApi, { ComputeRoutesOptions } from '../routes-api';

interface Props {
    apiClient: RoutesApi;
    origin: google.maps.LatLngLiteral;
    destination: google.maps.LatLngLiteral;
    routeOptions?: ComputeRoutesOptions;
}

const GoogleMapDirections: FC<Props> = ({ apiClient, origin, destination, routeOptions }) => {
    const [route, setRoute] = useState(null);
    const [steps, setSteps] = useState<any>([]);

    useEffect(() => {

        apiClient.computeRoutes(origin, destination, routeOptions).then((res) => {
            // we're only interested in the first result for this case
            const [route] = res.routes;
            console.log(res);

            // store in state and trigger rerendering
            setRoute(route);
            setSteps(route.legs[0].steps);
        });

    }, [origin, destination, routeOptions]);

    if (!route) return (
        <p>
            Route Not Found!
        </p>
    );

    return (
        <>
            {steps.map((step, index) => (
                <div key={index}>
                    {index + 1 + ". " + step.navigationInstruction.instructions}
                </div>
            ))}
        </>
    );
};

export default GoogleMapDirections;
