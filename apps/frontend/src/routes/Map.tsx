import { FC, useState, useEffect } from 'react';
import Directory from '../components/Directory';
import GoogleMap from '../components/GoogleMap.tsx';
import Directions from '../components/Directions.tsx';
import GoogleMapUI from '../components/GoogleMapUI.tsx';
import MapButton from '../components/MapButton.tsx';
import Canvas from '../components/Canvas';
import Input from '../components/Input.tsx';
import { SelectOption } from '../components/Select.tsx';
import { TravelMode } from '../google-maps';
import { Node } from 'common/src/nodes.ts';
import { ChevronRight, Mic } from 'lucide-react';
import { parseCommand, handleCommands } from '../commands.ts';
import axios from 'axios';
import FloorPlanPP1 from '../assets/svgs/PP-1.svg';
import FloorPlanPP3 from '../assets/svgs/PP-3.svg';
import FloorPlanPP4 from '../assets/svgs/PP-4.svg';
import FloorPlanCH1 from '../assets/svgs/CH-1.svg';
import FloorPlanFK1 from '../assets/svgs/FK-1.svg';
import Button from "../components/Button.tsx";
import {API_ROUTES} from "common/src/constants.ts";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";

export type BuildingAbbr = 'PP' | 'CH' | 'FK';
export type BuildingFloorAbbr = 'PP-1' | 'PP-3' | 'PP-4' | 'CH-1' | 'FK-1';

export interface Building {
    buildingAbbr: BuildingAbbr;
    buildingLong: string;
    latLng: google.maps.LatLngLiteral;
    firstFloor: BuildingFloorAbbr;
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
    },
    {
        buildingAbbr: 'CH',
        buildingLong: 'Chestnut Hill',
        latLng: { lat: 42.32642698120494, lng: -71.14987068240728 },
        firstFloor: 'CH-1',
    },
    {
        buildingAbbr: 'FK',
        buildingLong: 'Faulkner Hospital',
        latLng: { lat: 42.30105778072755, lng: -71.12759847830593 },
        firstFloor: 'FK-1',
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

const Map: FC = () => {
    const [destinationNodeID, setDestinationNodeID] = useState<number>(-1);
    const [floor, setFloor] = useState<BuildingFloorAbbr>('PP-1');
    const [canvasFloor, setCanvasFloor] = useState<BuildingFloorAbbr>('PP-1');
    const [canvasDestinationNodeID, setCanvasDestinationNodeID] = useState<number>(-1);
    const elevator20PP1NodeID = -2;
    const [selectedDepartment, setSelectedDepartment] = useState<Node | null>(null);
    const [displayedPath, setDisplayedPath] = useState<string[]>([]);
    const [reloadFloorButton, setReloadFloorButton] = useState<boolean>(false);

    const setDirections = (path: Node[]) => {
        if (path.length == 0) {
            return;
        }
        const newPath: Node[] = path.filter((x) => x.name != '');
        const directions: string[] = [];
        const floorNumber = floor.substring(3, 4);
        if (newPath[0].floor == '1') {
            directions.push('Arrive at the parking lot.');
            const entranceNode = newPath.find((n) => n.type == 'EXIT');
            if (entranceNode) directions.push('Enter through the ' + entranceNode!.name + '.');
        } else {
            directions.push('Get off at floor ' + floorNumber + '.');
        }

        for (let i = 1; i < newPath.length - 1; i++) {
            if (newPath[i].type == 'EXIT') {
                continue;
            }
            if (newPath[i].type == 'ELEV') {
                directions.push('Board the elevator and go to floor ' + floorNumber + '.');
                break;
            }
            directions.push('Proceed to ' + newPath[i].name + '.');
        }
        directions.push('Arrive at ' + newPath[newPath.length - 1].name + '.');

        setDisplayedPath(directions);
    };

    const [tabState, setTabState] = useState(true);

    const [hospitalLocation, setHospitalLocation] = useState<google.maps.LatLngLiteral>(
        buildings[0].latLng
    );

    const [userLocation, setUserLocation] = useState<google.maps.LatLngLiteral>();
    const [userAddress, setUserAddress] = useState('');

    const buildingOptions: SelectOption<BuildingAbbr>[] = buildings.map((x) => {
        return { label: x.buildingLong, value: x.buildingAbbr };
    });
    const [selectedBuilding, setSelectedBuilding] = useState<SelectOption<BuildingAbbr>>(
        buildingOptions[0]
    );

    const travelModeOptions: SelectOption<TravelMode>[] = [
        { label: 'Driving', value: 'DRIVE' },
        { label: 'Bicycling', value: 'BICYCLE' },
        { label: 'Walking', value: 'WALK' },
        { label: 'Transit', value: 'TRANSIT' },
    ];
    const [travelMode, setTravelMode] = useState<SelectOption<TravelMode>>(travelModeOptions[0]);

    const getCurrentLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((position) => {
                const newLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude,
                };
                setUserLocation(newLocation);

                const geocoder = new google.maps.Geocoder();
                geocoder.geocode({ location: newLocation }, (results, status) => {
                    if (status === 'OK' && results && results[0]) {
                        setUserAddress(results[0].formatted_address);
                    }
                });
            });
        }
    };

    const handleAddressSubmit = () => {
        if (userAddress.trim()) {
            const geocoder = new google.maps.Geocoder();
            geocoder.geocode({ address: userAddress }, (results, status) => {
                if (status === 'OK' && results && results[0]) {
                    const newLocation = results[0].geometry.location.toJSON();
                    setUserAddress(results[0].formatted_address);
                    setUserLocation(newLocation);
                }
            });
        }
    };

    function selectLocation(h: Node) {
        setSelectedBuilding(
            buildingOptions.find((x) => x.value == buildingFromAbbr(h.building).buildingAbbr)!
        );
        setHospitalLocation(buildingFromAbbr(h.building).latLng);
        setReloadFloorButton(!reloadFloorButton);

        setSelectedDepartment(h);
        setDestinationNodeID(h.node_id);
        const newFloor = floorSeparatedToWhole(h.floor, h.building);
        setFloor(newFloor.abbr);
        const bottomFloor = floorSeparatedToWhole('1', h.building);
        setCanvasFloor(bottomFloor.abbr);
        if (h.floor == '1') {
            setCanvasDestinationNodeID(h.node_id);
        } else {
            setCanvasDestinationNodeID(elevator20PP1NodeID); // CHANGE
        }
    }

    function floorButton(key: boolean) {
        switch (buildingFloorFromAbbr(floor).floor) {
            case '3':
                return (
                    <MapButton
                        text1="Floor 1"
                        text2="Floor 3"
                        onClick1={() => {
                            setCanvasFloor('PP-1');
                            setCanvasDestinationNodeID(elevator20PP1NodeID); // CHANGE
                        }}
                        onClick2={() => {
                            setCanvasFloor('PP-3');
                            setCanvasDestinationNodeID(destinationNodeID);
                        }}
                        className="top-[4em] right-0"
                        activeDefault={buildingFloorFromAbbr(canvasFloor).floor == '1'}
                        key={key ? -3 : -2}
                    />
                );
            case '4':
                return (
                    <MapButton
                        text1="Floor 1"
                        text2="Floor 4"
                        onClick1={() => {
                            setCanvasFloor('PP-1');
                            setCanvasDestinationNodeID(elevator20PP1NodeID);
                        }}
                        onClick2={() => {
                            setCanvasFloor('PP-4');
                            setCanvasDestinationNodeID(destinationNodeID);
                        }}
                        className="top-[4em] right-0"
                        activeDefault={buildingFloorFromAbbr(canvasFloor).floor == '1'}
                        key={key ? -10 : -11}
                    />
                );
            default:
                return (
                    <div className="absolute right-0 top-[4em] z-10 flex m-4 px-4 py-3 gap-1 rounded-xl bg-white shadow-sm">
                        <b>Floor 1</b>
                    </div>
                );
        }
    }

    useEffect(() => {
        axios
            .get(API_ROUTES.NODEHANDLER + '/directory', {
                headers: {
                    'Content-Type': 'application/json',
                },
            })
            .then((response) => {
                console.log(response.data);
                setLocations(response.data);
            });
    }, []);

    useEffect(() => {
        getCurrentLocation();
    }, []);

    const [directoryOpen, setDirectoryOpen] = useState(buildings.map(() => false));
    const [command, setCommand] = useState('');
    const [locations, setLocations] = useState<Node[]>([])

    function handleCommandInput() {
        const parsedCommand = parseCommand(command,
            locations,
            [...travelModeOptions,
                {label: 'Bike', value: 'BICYCLE'},
                {label: 'Biking', value: 'BICYCLE'},
                {label: 'Bicycle', value: 'BICYCLE'},
                {label: 'Walk', value: 'WALK'},
                {label: 'Run', value: 'WALK'},
                {label: 'Drive', value: 'DRIVE'},
                {label: 'Train', value: 'TRANSIT'},
                {label: 'Trolley', value: 'TRANSIT'}]);
        if (parsedCommand.length != 0) {
            handleCommands(parsedCommand,
                locations,
                selectLocation,
                setTabState,
                travelModeOptions,
                setTravelMode,
                directoryOpen,
                setDirectoryOpen,
                destinationNodeID,
                setCanvasFloor,
                setCanvasDestinationNodeID,
                elevator20PP1NodeID,
                setReloadFloorButton,
                reloadFloorButton,
                setSelectedBuilding,
                setFloor,
                setDestinationNodeID,
                setDisplayedPath,
                setSelectedDepartment,
                setHospitalLocation,
                tabState);
            setCommand('');
        } else {
            console.log('bad');
        }
    }

    const {
        transcript,
        listening,
        resetTranscript,
        browserSupportsSpeechRecognition
    } = useSpeechRecognition();

    useEffect(() => {
        setCommand(transcript);
    }, [transcript]);

    function changeListening() {
        if (listening) {
            SpeechRecognition.stopListening();
            console.log('Stopped listening')
            console.log(transcript)
        }
        else {
            console.log('Listening')
            SpeechRecognition.startListening();
        }

    }

    return (
        <main className="flex relative">

            <div className='absolute flex top-0 z-10 bg-white p-2 rounded-2xl shadow-sm m-4 left-[50vw] translate-x-[-50%]'>
                <Button
                    className="rounded-r-none"
                    variant="regular"
                    icon={<Mic />}
                    onClick={() => changeListening()}
                />
                <Input value={command}
                       className='rounded-none outline-offset-2'
                       placeholder='Enter command...'
                       onChange={(e) => { setCommand(e.target.value)}}
                       onKeyDown={(e) => {
                           if (e.key === 'Enter') handleCommandInput();
                       }}
                />
                <Button
                    className="rounded-l-none"
                    variant="suggested"
                    icon={<ChevronRight />}
                    onClick={() => handleCommandInput()}
                />
            </div>
            {tabState ? (
                <>
                    <GoogleMap
                        userLocation={userLocation}
                        destinationLocation={hospitalLocation}
                        routesOptions={{
                            units: 'IMPERIAL',
                            travelMode: travelMode.value,
                        }}
                        destinationName={buildingFromAbbr(selectedBuilding.value).buildingLong}
                    />
                    <div className="absolute top-0 left-0 w-80 flex flex-col m-4 gap-4">
                        <GoogleMapUI
                            userAddress={userAddress}
                            setUserAddress={setUserAddress}
                            handleAddressSubmit={handleAddressSubmit}
                            getCurrentLocation={getCurrentLocation}
                            selectedBuilding={selectedBuilding}
                            setSelectedBuilding={(option) => {
                                const newBuilding = buildingFromAbbr(option.value)!;
                                setSelectedBuilding(option);
                                setHospitalLocation(newBuilding.latLng);
                                setFloor(newBuilding.firstFloor);
                                setCanvasFloor(newBuilding.firstFloor);
                                setDestinationNodeID(-1);
                                setCanvasDestinationNodeID(-1);
                                setSelectedDepartment(null);
                                setDisplayedPath([]);
                            }}
                            buildingOptions={buildingOptions}
                            travelMode={travelMode}
                            setTravelMode={setTravelMode}
                            travelModeOptions={travelModeOptions}
                        />
                        <Directory
                            onSelect={selectLocation}
                            selectedBuilding={selectedBuilding.value}
                            selectedDepartment={selectedDepartment}
                            isGoogleMap={true}
                            locations={locations}
                            key={locations[0] ? locations[0].node_id : -1}
                            directoryOpen={directoryOpen}
                            setDirectoryOpen={setDirectoryOpen}
                        />
                    </div>
                </>
            ) : (
                <>
                    <div className="bg-[#C3F1D5] w-full">
                        <div className="mx-auto my-0 w-fit">
                            <Canvas
                                destinationNodeID={canvasDestinationNodeID}
                                isEditor={false}
                                floor={canvasFloor}
                                getPath={setDirections}
                            ></Canvas>
                        </div>
                        <Directions steps={displayedPath} />
                    </div>
                    <div className="absolute top-0 left-0 w-80 flex flex-col m-4 gap-4">
                        <Directory
                            onSelect={selectLocation}
                            selectedBuilding={selectedBuilding.value}
                            selectedDepartment={selectedDepartment}
                            isGoogleMap={false}
                            locations={locations}
                            key={locations[0] ? locations[0].node_id : -1}
                        />
                    </div>
                </>
            )}
            <MapButton
                text1="Google Map"
                text2="Hospital Map"
                onClick1={() => {
                    setTabState(true);
                }}
                onClick2={() => setTabState(false)}
                className="top-0 right-0"
                activeDefault={tabState}
                key={tabState ? -2 : -6}
            />
            {!tabState &&
                destinationNodeID > -1 &&
                (!reloadFloorButton ? floorButton(false) : floorButton(true))}
        </main>
    );
};

export default Map;
