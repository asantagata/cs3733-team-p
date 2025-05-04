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
import Button from '../components/Button.tsx';
import { API_ROUTES } from 'common/src/constants.ts';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import {
    BuildingAbbr,
    BuildingFloorAbbr,
    buildings,
    buildingFloorFromAbbr,
    buildingFromAbbr,
    floorSeparatedToWhole,
} from '../buildings.ts';
import { setDirections, Step } from '../directions.ts';
import HelpButton from '../components/HelpButton.tsx';
import Card from '../components/Card.tsx';

const Map: FC = () => {
    const [destinationNodeID, setDestinationNodeID] = useState<number>(-1);
    const [floor, setFloor] = useState<BuildingFloorAbbr>('PP-1');
    const [canvasFloor, setCanvasFloor] = useState<BuildingFloorAbbr>('PP-1');
    const [canvasDestinationNodeID, setCanvasDestinationNodeID] = useState<number>(-1);
    const elevator20PP1NodeID = -2;
    const [selectedDepartment, setSelectedDepartment] = useState<Node | null>(null);
    const [displayedPath, setDisplayedPath] = useState<Step[]>([]);
    const [reloadFloorButton, setReloadFloorButton] = useState<boolean>(false);
    const [useMeters, setUseMeters] = useState<boolean>(false);

    const [tabState, setTabState] = useState(true);

    const [hospitalLocation, setHospitalLocation] = useState<google.maps.LatLngLiteral>(
        buildings[0].latLng
    );

    const [userLocation, setUserLocation] = useState<google.maps.LatLngLiteral>();
    const [userAddress, setUserAddress] = useState<string>('');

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

    const handleAddressSubmit = (givenAddress?: string) => {
        const untrimmedAddress = givenAddress ?? userAddress;
        const address = untrimmedAddress.trim();
        if (address.trim()) {
            const geocoder = new google.maps.Geocoder();
            geocoder.geocode({ address: address }, (results, status) => {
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
                        className="top-[4em] right-0 absolute"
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
                        className="top-[4em] right-0 absolute"
                        activeDefault={buildingFloorFromAbbr(canvasFloor).floor == '1'}
                        key={key ? -10 : -11}
                    />
                );
            default:
                return (
                    <Card className="absolute right-0 top-[4em] z-10 flex m-4 px-4 py-3 gap-1">
                        <b>Floor {selectedBuilding.value == 'BW' ? '2' : '1'}</b>
                    </Card>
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
    const [locations, setLocations] = useState<Node[]>([]);

    function handleCommandInput() {
        const parsedCommand = parseCommand(
            command,
            locations,
            [
                ...travelModeOptions,
                { label: 'Bike', value: 'BICYCLE' },
                { label: 'Biking', value: 'BICYCLE' },
                { label: 'Bicycle', value: 'BICYCLE' },
                { label: 'Walk', value: 'WALK' },
                { label: 'Run', value: 'WALK' },
                { label: 'Drive', value: 'DRIVE' },
                { label: 'Train', value: 'TRANSIT' },
                { label: 'Trolley', value: 'TRANSIT' },
            ],
            tabState,
            selectedBuilding.value
        );
        if (parsedCommand.length != 0) {
            handleCommands(
                parsedCommand,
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
                tabState,
                setUserAddress,
                handleAddressSubmit
            );
            setCommand('');
        } else {
            console.log('bad');
        }
    }

    const { transcript, resetTranscript, interimTranscript, browserSupportsSpeechRecognition } =
        useSpeechRecognition();

    const [isStart, setIsStart] = useState(false);
    const [thisPage, setThisPage] = useState(location.href);
    let currentPage = location.href;

    setInterval(function () {
        if (browserSupportsSpeechRecognition && thisPage === currentPage) {
            SpeechRecognition.startListening({ continuous: true });
        }

        if (currentPage != location.href) {
            currentPage = location.href;
            SpeechRecognition.stopListening();
        }
    }, 500);

    useEffect(() => {
        if (!isStart && transcript.includes('listen')) {
            resetTranscript();
            setIsStart(true);
        }
        if (isStart) {
            setCommand(transcript);
            if (
                transcript.includes('stop') ||
                transcript.includes('enter') ||
                (interimTranscript === '' && transcript != '')
            ) {
                submitCommand();
            }
        }
    }, [transcript]);

    function submitCommand() {
        setIsStart(false);
        handleCommandInput();
        setCommand('');
        resetTranscript();
    }

    const googleMapHelp: JSX.Element = (
        <>
            <p>
                Use the textbox to input the address you wish to navigate from. You can also use the
                target button to use your current location with your permission.
            </p>
            <br />
            <p>
                Use the destination dropdown to select which hospital location you would like to
                navigate to. You can also select a department from the Directory below to
                automatically navigate to the hospital with that department.
            </p>
            <br />
            <p>
                Use the method of travel dropdown to select which mode of transportation you would
                like to navigate by.
            </p>
            <br />
            <p>
                You can also use the textbox at the top of the page to input commands to use the
                navigation page. Try typing "Navigate from Boston to Faulkner Hospital by biking" to
                test it out!
            </p>
            <br />
            <p>
                You can also press the microphone button and say your command out loud to use voice
                commands.
            </p>
            <br />
            <p>
                When you've arrived at the hospital, use the button at the top right of the page to
                switch to the hospital floor map.
            </p>
        </>
    );

    const hospitalMapHelp: JSX.Element = (
        <>
            <p>
                Now that you have arrived at the hospital, choose a department from the directory
                and follow the animated path to your chosen destination!
            </p>
        </>
    );

    return (
        <main className="flex relative">
            <Card className="absolute flex top-0 z-10 p-2 m-4 left-[50vw] translate-x-[-50%]">
                <Button
                    className="rounded-r-none"
                    variant="regular"
                    icon={<Mic className={isStart ? 'stroke-red-500' : ''} />}
                    onClick={() => {
                        if (browserSupportsSpeechRecognition) {
                            setIsStart(!isStart);
                            resetTranscript();
                        }
                        else {
                            setIsStart(false);
                    }}}
                />
                <Input
                    value={command}
                    className="rounded-none -outline-offset-2"
                    placeholder="Enter command..."
                    onChange={(e) => {
                        setCommand(e.target.value);
                    }}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') handleCommandInput();
                    }}
                />
                <Button
                    className="rounded-l-none hover:cursor-pointer"
                    variant="suggested"
                    icon={<ChevronRight />}
                    onClick={() => submitCommand()}
                />
            </Card>
            {tabState ? (
                <>
                    <GoogleMap
                        userLocation={userLocation}
                        destinationLocation={hospitalLocation}
                        routesOptions={{
                            units: useMeters ? 'METRIC' : 'IMPERIAL',
                            travelMode: travelMode.value,
                        }}
                        destinationName={buildingFromAbbr(selectedBuilding.value).buildingLong}
                        useMeters={useMeters}
                        setUseMeters={setUseMeters}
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
                                setDisplayedPath={setDisplayedPath}
                                totalFinalNode={
                                    selectedDepartment == null ? undefined : selectedDepartment
                                }
                                useMeters={useMeters}
                            ></Canvas>
                        </div>
                        <Directions
                            steps={displayedPath}
                            useMeters={useMeters}
                            setUseMeters={setUseMeters}
                        />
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
            <div className="absolute top-0 right-0 flex gap-0 items-center z-10">
                <MapButton
                    text1="Google Map"
                    text2="Hospital Map"
                    onClick1={() => {
                        setTabState(true);
                    }}
                    onClick2={() => setTabState(false)}
                    activeDefault={tabState}
                    key={tabState ? -2 : -6}
                />
                <HelpButton
                    popupHeader="Navigation Page"
                    buttonVariant="flat"
                    className="mr-4 bg-background-50 dark:bg-background-900"
                    rounded={true}
                >
                    {tabState ? googleMapHelp : hospitalMapHelp}
                </HelpButton>
            </div>
            {!tabState &&
                destinationNodeID > -1 &&
                (!reloadFloorButton ? floorButton(false) : floorButton(true))}
        </main>
    );
};

export default Map;
