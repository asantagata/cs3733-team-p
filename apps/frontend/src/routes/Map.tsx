import { FC, useState, useEffect } from 'react';
import Directory from '../components/Directory';
import GoogleMap from '../components/GoogleMap.tsx';
import MapButton from '../components/MapButton.tsx';
import Canvas from '../components/Canvas';
import Button from '../components/Button.tsx';
import Input from '../components/Input.tsx';
import Select from '../components/Select.tsx';
import { SelectOption } from '../components/Select.tsx';
import { LocateFixed, Circle, EllipsisVertical, MapPin, SendHorizonal } from 'lucide-react';
import { ComputeRoutesOptions } from '../routes-api.ts';
import { Node } from '../../../../packages/common/src/nodes.ts';

const Map: FC = () => {
    const [destinationNodeID, setDestinationNodeID] = useState<number>(-1);
    const [floor, setFloor] = useState<'PP-1' | 'PP-3' | 'PP-4' | 'CH-1'>('PP-1');
    const [canvasFloor, setCanvasFloor] = useState<'PP-1' | 'PP-3' | 'PP-4' | 'CH-1'>('PP-1');
    const [canvasDestinationNodeID, setCanvasDestinationNodeID] = useState<number>(-1);
    const elevator20PP1NodeID = 18;
    const [selectedDepartment, setSelectedDepartment] = useState<Node | null>(null);

    function selectLocation(h: Node) {
        console.log(h);
        setSelectedDepartment(h);
        setDestinationNodeID(h.node_id);
        if (h.building.charAt(0) == 'P') {
            if (h.floor == '1') {
                setFloor('PP-1');
                setCanvasFloor('PP-1');
                setCanvasDestinationNodeID(h.node_id);
            } else if (h.floor == '3') {
                setFloor('PP-3');
                setCanvasFloor('PP-1');
                setCanvasDestinationNodeID(elevator20PP1NodeID);
            } else {
                setFloor('PP-4');
                setCanvasFloor('PP-1');
                setCanvasDestinationNodeID(elevator20PP1NodeID);
            }
        } else {
            setFloor('CH-1');
            setCanvasFloor('CH-1');
            setCanvasDestinationNodeID(h.node_id);
        }
    }

    const [tabState, setTabState] = useState(true);

    const hospitalLocations: { [key: string]: google.maps.LatLngLiteral } = {
        patriotPlace: { lat: 42.0922265, lng: -71.2665491 },
        chestnutHill: { lat: 42.32642698120494, lng: -71.14987068240728 },
    };

    const [hospitalLocation, setHospitalLocation] = useState<google.maps.LatLngLiteral>(
        hospitalLocations.patriotPlace
    );

    const [userLocation, setUserLocation] = useState<google.maps.LatLngLiteral>();
    const [userAddress, setUserAddress] = useState('');

    const travelModeOptions: SelectOption<ComputeRoutesOptions['travelMode']>[] = [
        { label: 'Driving', value: 'DRIVE' },
        { label: 'Bicycling', value: 'BICYCLE' },
        { label: 'Walking', value: 'WALK' },
        { label: 'Transit', value: 'TRANSIT' },
    ];
    const [travelMode, setTravelMode] = useState<SelectOption<ComputeRoutesOptions['travelMode']>>(
        travelModeOptions[0]
    );

    const buildingOptions: SelectOption<string>[] = [
        { label: 'Patriot Place', value: 'PP' },
        { label: 'Chestnut Hill', value: 'CH' },
    ];
    const [selectedBuilding, setSelectedBuilding] = useState<SelectOption<string>>(
        buildingOptions[0]
    );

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

    useEffect(() => {
        getCurrentLocation();
    }, []);

    function floorButton() {
        switch (floor) {
            case 'PP-3':
                return (
                    <MapButton
                        text1="Floor 1"
                        text2="Floor 3"
                        onClick1={() => {
                            setCanvasFloor('PP-1');
                            setCanvasDestinationNodeID(elevator20PP1NodeID);
                        }}
                        onClick2={() => {
                            setCanvasFloor('PP-3');
                            setCanvasDestinationNodeID(destinationNodeID);
                        }}
                        className="top-[4em] right-0"
                    />
                );
            case 'PP-4':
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

    return (
        <main className="flex relative">
            <MapButton
                text1="Google Map"
                text2="Hospital Map"
                onClick1={() => {
                    setTabState(true);
                    setDestinationNodeID(-1);
                    setCanvasDestinationNodeID(-1);
                    setSelectedDepartment(null);
                }}
                onClick2={() => setTabState(false)}
                className="top-0 right-0"
            />
            {!tabState && destinationNodeID > -1 && floorButton()}
            {tabState ? (
                <GoogleMap
                    userLocation={userLocation}
                    destinationLocation={hospitalLocation}
                    travelMode={travelMode.value as ComputeRoutesOptions['travelMode']}
                >
                    <div className="absolute left-0 top-0 m-4 p-2 gap-2 flex flex-col bg-white shadow-sm rounded-2xl">
                        <div className="flex gap-2">
                            <div className="flex flex-col items-center justify-evenly mt-1.5">
                                <Circle width={14} height={14} strokeWidth={3} />
                                <EllipsisVertical width={18} height={18} />
                                <MapPin width={22} height={22} />
                            </div>
                            <div className="flex flex-col gap-2">
                                <div className="flex items-center">
                                    <Input
                                        className="rounded-r-none -outline-offset-2"
                                        placeholder="Enter your address"
                                        value={userAddress}
                                        onChange={(e) => setUserAddress(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') handleAddressSubmit();
                                        }}
                                    />
                                    <Button
                                        className="rounded-l-none mr-2"
                                        variant="suggested"
                                        icon={<SendHorizonal />}
                                        onClick={handleAddressSubmit}
                                    />
                                    <Button
                                        variant="flat"
                                        icon={<LocateFixed />}
                                        onClick={getCurrentLocation}
                                    />
                                </div>
                                <Select
                                    selected={selectedBuilding}
                                    setSelected={(option) => {
                                        setSelectedBuilding(option);
                                        setHospitalLocation(
                                            option.value == 'PP'
                                                ? hospitalLocations.patriotPlace
                                                : hospitalLocations.chestnutHill
                                        );
                                        setFloor(option.value == 'PP' ? 'PP-1' : 'CH-1');
                                        setCanvasFloor(option.value == 'PP' ? 'PP-1' : 'CH-1');
                                        setDestinationNodeID(-1);
                                        setCanvasDestinationNodeID(-1);
                                        setSelectedDepartment(null);
                                    }}
                                    options={buildingOptions}
                                />
                            </div>
                        </div>
                        <Select
                            selected={travelMode}
                            setSelected={setTravelMode}
                            options={travelModeOptions}
                        />
                    </div>
                </GoogleMap>
            ) : (
                <div className="bg-[#C3F1D5] w-full">
                    <div className="mx-auto my-0 w-fit">
                        <Canvas
                            destinationNodeID={canvasDestinationNodeID}
                            isEditor={false}
                            floor={canvasFloor}
                        >
                            <Directory
                                onSelect={selectLocation}
                                selectedBuilding={selectedBuilding.value}
                                selectedDepartment={selectedDepartment}
                            />
                        </Canvas>
                    </div>
                </div>
            )}
        </main>
    );
};

export default Map;
