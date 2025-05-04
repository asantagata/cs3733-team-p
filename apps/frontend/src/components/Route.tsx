import { FC, useEffect } from 'react';
import { AdvancedMarker, AdvancedMarkerAnchorPoint, useMap } from '@vis.gl/react-google-maps';
import Polyline from './Polyline';
import { Route as RouteType, RouteStep } from '../google-maps';
import { getBaseColor } from '../colorUtils';

interface Props {
    route?: RouteType;
    routeSteps: RouteStep[];
    origin: google.maps.LatLngLiteral;
    destination: google.maps.LatLngLiteral;
}

const Route: FC<Props> = ({ route, routeSteps, origin, destination }) => {
    const map = useMap();
    useEffect(() => {
        if (!map || !route) return;
        // fit map to the viewport returned from the API
        const { high, low } = route.viewport;
        const bounds: google.maps.LatLngBoundsLiteral = {
            north: high.latitude,
            south: low.latitude,
            east: high.longitude,
            west: low.longitude,
        };

        map.fitBounds(bounds);
    }, [route, origin, destination]);

    // Every step of the route is visualized using a polyline (see ./polyline.tsx);
    // color and weight depend on the travel mode. For public transit lines
    // with established colors, the official color will be used.
    const polylines = routeSteps.map((step, index) => {
        const travelMode = step.travelMode;
        const weight = travelMode === 'BICYCLE' || travelMode === 'WALK' ? 3 : 6;
        const color = getBaseColor();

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
                <div className="w-2 h-2 rounded-full bg-background-50 border-1 border-accent-500" />
            </AdvancedMarker>
        );
    });

    return (
        <>
            {polylines}
            {stepMarkers}
            <AdvancedMarker position={origin} anchorPoint={AdvancedMarkerAnchorPoint.CENTER}>
                <div className="w-4 h-4 rounded-full bg-accent-500 border-2 border-background-50" />
            </AdvancedMarker>
            <AdvancedMarker position={destination} />
        </>
    );
};

export default Route;
