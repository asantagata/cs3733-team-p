const fields = ['routes.viewport', 'routes.legs', 'routes.polylineDetails'];

// docs at https://developers.google.com/maps/documentation/routes/reference/rest/v2/TopLevel/computeRoutes

const ROUTES_API_ENDPOINT = 'https://routes.googleapis.com/directions/v2:computeRoutes';

export interface ComputeRoutesOptions {
    travelMode?: 'DRIVE' | 'BICYCLE' | 'WALK' | 'TRANSIT';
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

export default class RoutesApi {
    private readonly apiKey: string;

    constructor(apiKey: string) {
        this.apiKey = apiKey;
    }

    async computeRoutes(
        from: google.maps.LatLngLiteral,
        to: google.maps.LatLngLiteral,
        options?: ComputeRoutesOptions
    ) {
        const routeRequest = {
            origin: {
                location: { latLng: { longitude: from.lng, latitude: from.lat } },
            },
            destination: {
                location: { latLng: { longitude: to.lng, latitude: to.lat } },
            },
            ...options,
        };

        const url = new URL(ROUTES_API_ENDPOINT);
        url.searchParams.set('fields', fields.join(','));

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Goog-Api-Key': this.apiKey,
            },
            body: JSON.stringify(routeRequest),
        });

        if (!response.ok) {
            throw new Error(
                `Request failed with status: ${response.status} - ${response.statusText}`
            );
        }

        return await response.json();
    }
}
