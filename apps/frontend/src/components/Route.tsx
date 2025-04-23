import { FC, useEffect, useState } from 'react';
import { AdvancedMarker, AdvancedMarkerAnchorPoint, useMap } from '@vis.gl/react-google-maps';
import RoutesApi, { ComputeRoutesOptions } from '../routes-api';
import Polyline from './Polyline';

interface Props {
    route: google.maps.DirectionsRoute;
    routeSteps: google.maps.DirectionsStep[];
    origin: google.maps.LatLngLiteral;
    destination: google.maps.LatLngLiteral;
}

const Route: FC<Props> = ({ route, routeSteps, origin, destination }) => {

    const map = useMap();
    useEffect(() => {
        if (!map) return;
        if (!route) return;
        // fit map to the viewport returned from the API
        console.log(route);
        const high: google.maps.LatLngLiteral = route.viewport.high;
        const low: google.maps.LatLngLiteral = route.viewport.low;
        const bounds: google.maps.LatLngBoundsLiteral = {
            north: high.latitude,
            south: low.latitude,
            east: high.longitude,
            west: low.longitude,
        };

        map.fitBounds(bounds);
    }, []);

    // Every step of the route is visualized using a polyline (see ./polyline.tsx);
    // color and weight depend on the travel mode. For public transit lines
    // with established colors, the official color will be used.
    const polylines = routeSteps.map((step, index) => {
        const travelMode = step.travelMode;
        const weight = travelMode === 'BICYCLE' || travelMode === 'WALK' ? 3 : 6;
        const color = travelMode === 'TRANSIT' ? '#ad46ff' : '#2b7fff';

        return (
            <Polyline
                key={`${index}-polyline`}
                encodedPath={step.polyline.encodedPolyline}
                strokeWeight={weight}
                strokeColor={color}
            />
        );
    });

    // At the beginning of every step, an AdvancedMarker with a small circle is placed.
    // The beginning of the first step is omitted for a different marker.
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
                <div className="w-2 h-2 rounded-full bg-white border-1 border-blue-500" />
            </AdvancedMarker>
        );
    });

    return (
        <>
            {polylines}
            {stepMarkers}
            <AdvancedMarker position={origin} anchorPoint={AdvancedMarkerAnchorPoint.CENTER}>
                <div className="w-4 h-4 rounded-full bg-blue-500 border-2 border-white" />
            </AdvancedMarker>
            <AdvancedMarker position={destination} />
        </>
    );
};

export default Route;
