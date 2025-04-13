import { FC, useEffect, useState } from 'react';
import { AdvancedMarker, AdvancedMarkerAnchorPoint, useMap } from '@vis.gl/react-google-maps';
import RoutesApi, { ComputeRoutesOptions } from '../routes-api';
import Polyline from './Polyline';

interface Props {
    apiClient: RoutesApi;
    origin: google.maps.LatLngLiteral;
    destination: google.maps.LatLngLiteral;
    routeOptions?: ComputeRoutesOptions;
}

const Route: FC<Props> = ({ apiClient, origin, destination, routeOptions }) => {
    const appearance = {
        walkingPolylineColor: '#006ca6',
        defaultPolylineColor: '#006ca6',
        stepMarkerFillColor: '#ffffff',
        stepMarkerBorderColor: '#ffffff',
    };

    const [route, setRoute] = useState(null);

    const map = useMap();
    useEffect(() => {
        if (!map) return;

        apiClient.computeRoutes(origin, destination, routeOptions).then((res) => {
            // we're only interested in the first result for this case
            const [route] = res.routes;

            // store in state and trigger rerendering
            setRoute(route);

            // fit map to the viewport returned from the API
            const { high, low } = route.viewport;
            const bounds: google.maps.LatLngBoundsLiteral = {
                north: high.latitude,
                south: low.latitude,
                east: high.longitude,
                west: low.longitude,
            };

            map.fitBounds(bounds);
        });
    }, [origin, destination, routeOptions]);

    if (!route) return null;

    // With only two waypoints, our route will have a single leg.
    // We now want to create a visualization for the steps in that leg.
    const routeSteps: any[] = route.legs[0].steps;

    // Every step of the route is visualized using a polyline (see ./polyline.tsx);
    // color and weight depend on the travel mode. For public transit lines
    // with established colors, the official color will be used.
    const polylines = routeSteps.map((step, index) => {
        const isWalking = step.travelMode === 'WALK';
        const color = isWalking
            ? appearance.walkingPolylineColor
            : (step?.transitDetails?.transitLine?.color ?? appearance.defaultPolylineColor);

        return (
            <Polyline
                key={`${index}-polyline`}
                encodedPath={step.polyline.encodedPolyline}
                strokeWeight={isWalking ? 2 : 6}
                strokeColor={color}
            />
        );
    });

    // At the beginning of every step, an AdvancedMarker with a small circle is placed.
    // The beginning of the first step is omitted for a different marker.
    const stepMarkerStyle = {
        backgroundColor: appearance.stepMarkerFillColor,
        borderColor: appearance.stepMarkerBorderColor,
        width: 8,
        height: 8,
        border: `1px solid`,
        borderRadius: '50%',
    };

    const stepMarkers = routeSteps.slice(1).map((step, index) => {
        const position = {
            lat: step.startLocation.latLng.latitude,
            lng: step.startLocation.latLng.longitude,
        };

        return (
            <AdvancedMarker
                key={`${index}-start`}
                anchorPoint={AdvancedMarkerAnchorPoint.CENTER}
                position={position}
            >
                <div style={stepMarkerStyle} />
            </AdvancedMarker>
        );
    });

    return (
        <>
            <AdvancedMarker position={origin} />
            <AdvancedMarker position={destination} />

            {polylines}
            {stepMarkers}
        </>
    );
};

export default Route;
