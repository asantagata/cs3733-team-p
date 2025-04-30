import FloorPlanPP1 from "./assets/svgs/PP-1.svg";
import FloorPlanPP3 from "./assets/svgs/PP-3.svg";
import FloorPlanPP4 from "./assets/svgs/PP-4.svg";
import FloorPlanCH1 from "./assets/svgs/CH-1.svg";
import FloorPlanFK1 from "./assets/svgs/FK-1.svg";
import FloorPlanBW1 from './assets/svgs/BW-1.svg';
export type BuildingAbbr = 'PP' | 'CH' | 'FK' | 'BW';
export type BuildingFloorAbbr = 'PP-1' | 'PP-3' | 'PP-4' | 'CH-1' | 'FK-1' | 'BW-1';

export interface Building {
    buildingAbbr: BuildingAbbr;
    buildingLong: string;
    latLng: google.maps.LatLngLiteral;
    firstFloor: BuildingFloorAbbr;
    feetPerPx: number;
    metersPerPx: number;
}

export interface BuildingFloor {
    abbr: BuildingFloorAbbr;
    long: string;
    buildingAbbr: BuildingAbbr;
    buildingLong: string;
    floor: string;
    svg: string;
}

export const buildings: Building[] = [
    {
        buildingAbbr: 'PP',
        buildingLong: 'Patriot Place',
        latLng: { lat: 42.0922265, lng: -71.2665491 },
        firstFloor: 'PP-1',
        feetPerPx: 0.7658862876254181,
        metersPerPx: 0.23344214046
    },
    {
        buildingAbbr: 'CH',
        buildingLong: 'Chestnut Hill',
        latLng: { lat: 42.32642698120494, lng: -71.14987068240728 },
        firstFloor: 'CH-1',
        feetPerPx: 0.4659340659340659,
        metersPerPx: 0.14201670329
    },
    {
        buildingAbbr: 'FK',
        buildingLong: 'Faulkner Hospital',
        latLng: { lat: 42.30105778072755, lng: -71.12759847830593 },
        firstFloor: 'FK-1',
        feetPerPx: 1.334065934065934,
        metersPerPx: 0.4066232967
    },
    {
        buildingAbbr: 'BW',
        buildingLong: 'Brigham & Women\'s Hospital',
        latLng: { lat: 42.335331, lng: -71.106007 },
        firstFloor: 'BW-1',
        feetPerPx: 1.1538461538461537,
        metersPerPx: 0.35169230769
    },
];

export const buildingFloors: BuildingFloor[] = [
    {
        abbr: 'PP-1',
        long: 'Patriot Place, 1st Floor',
        buildingAbbr: 'PP',
        buildingLong: 'Patriot Place',
        floor: '1',
        svg: FloorPlanPP1,
    },
    {
        abbr: 'PP-3',
        long: 'Patriot Place, 3rd Floor',
        buildingAbbr: 'PP',
        buildingLong: 'Patriot Place',
        floor: '3',
        svg: FloorPlanPP3,
    },
    {
        abbr: 'PP-4',
        long: 'Patriot Place, 4th Floor',
        buildingAbbr: 'PP',
        buildingLong: 'Patriot Place',
        floor: '4',
        svg: FloorPlanPP4,
    },
    {
        abbr: 'CH-1',
        long: 'Chestnut Hill, 1st Floor',
        buildingAbbr: 'CH',
        buildingLong: 'Chestnut Hill',
        floor: '1',
        svg: FloorPlanCH1,
    },
    {
        abbr: 'FK-1',
        long: 'Faulkner Hospital, 1st Floor',
        buildingAbbr: 'FK',
        buildingLong: 'Faulkner Hospital',
        floor: '1',
        svg: FloorPlanFK1,
    },
    {
        abbr: 'BW-1',
        long: 'Brigham & Women\'s Hospital, 2nd Floor',
        buildingAbbr: 'BW',
        buildingLong: 'Brigham & Women\'s Hospital',
        floor: '1',
        svg: FloorPlanBW1,
    },
];

export function buildingFloorFromAbbr(abbr: BuildingFloorAbbr): BuildingFloor {
    return buildingFloors.find((x) => x.abbr == abbr)!;
}

export function buildingFromAbbr(abbr: string): Building {
    const foundBuilding = buildings.find((x) => x.buildingAbbr == abbr);
    if (foundBuilding) return foundBuilding;
    return buildings[0];
}

export function floorSeparatedToWhole(floor: string, building: string) {
    // assume building is buildingAbbr
    const foundFloor = buildingFloors.find((x) => x.buildingAbbr == building && x.floor == floor);
    if (foundFloor) {
        return foundFloor;
    } else {
        // building is buildingLong
        return buildingFloors.find((x) => x.buildingLong == building && x.floor == floor)!;
    }
}
