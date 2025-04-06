import { FC, useState } from 'react';

interface Location {
    department?: string;
    name: string;
    floor: number;
    building: string;
    side?: string;
}

const LocationList: FC = () => {
    const existingLocations: Location[] = [];

    return (
        <main>

        </main>
    );
};

export default LocationList;
