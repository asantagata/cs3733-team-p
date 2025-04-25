export type TravelMode = 'DRIVE' | 'BICYCLE' | 'WALK' | 'TRANSIT';

export interface RoutesOptions {
    travelMode?: TravelMode;
    routingPreference?: 'TRAFFIC_AWARE' | 'TRAFFIC_AWARE_OPTIMAL' | 'TRAFFIC_UNAWARE';
    departureTime?: string;
    computeAlternativeRoutes?: boolean;
    routeModifiers?: {
        avoidTolls?: boolean;
        avoidHighways?: boolean;
        avoidFerries?: boolean;
    };
    languageCode?: string;
    units?: 'METRIC' | 'IMPERIAL';
}

export interface RoutesApiResponse {
    routes?: Route[];
}

export interface Route {
    legs: RouteLeg[];
    viewport: {
        high: LatLngLiteral;
        low: LatLngLiteral;
    };
}

interface RouteLeg {
    distanceMeters: number;
    duration: string;
    staticDuration: string;
    polyline: {
        encodedPolyline: string;
    };
    startLocation: {
        latLng: LatLngLiteral;
    };
    endLocation: {
        latLng: LatLngLiteral;
    };
    steps: RouteStep[];
}

export interface RouteStep {
    distanceMeters: number;
    staticDuration: string;
    polyline: {
        encodedPolyline: string;
    };
    startLocation: {
        latLng: LatLngLiteral;
    };
    endLocation: {
        latLng: LatLngLiteral;
    };
    navigationInstruction?: {
        maneuver: string;
        instructions: string;
    };
    localizedValues: {
        distance: {
            text: string;
        };
        staticDuration: {
            text: string;
        };
    };
    travelMode: travelMode;
}

interface LatLngLiteral {
    latitude: number;
    longitude: number;
}
