import { FC, useEffect, useState } from 'react';
import RoutesApi, { ComputeRoutesOptions } from '../routes-api';
import FoldText from './FoldText.tsx';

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
        <p>'Route Not Found!'</p>
    );

    const getDirections = (): string => {
        const directions: string = steps.reduce((str: string, step: any, index: number): string => {
            return str + (index + 1 + '. ' + step.navigationInstruction.instructions + '\n');
        }, '');
        console.log(directions);
        return directions;
    };

    return (
        <>
            <FoldText
                text={getDirections()}
                buttonTextClosed={'Show Text Directions'}
                buttonTextOpen={'Hide Text Directions'}
            />

        </>
    );
};

export default GoogleMapDirections;
