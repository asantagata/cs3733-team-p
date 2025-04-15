import { FC, useState, useEffect } from 'react';
import Directory, { HospitalLocation } from '../components/Directory';
import GoogleMap from '../components/GoogleMap.tsx';
import MapButton from '../components/MapButton.tsx';
import Canvas from '../components/Canvas';
import Button from '../components/Button.tsx';
import Input from '../components/Input.tsx';
import Select from '../components/Select.tsx';
import { LocateFixed, Circle, EllipsisVertical, MapPin, SendHorizonal } from 'lucide-react';
import { ComputeRoutesOptions } from '../routes-api.ts';

const Map: FC = () => {
    const [destinationNodeID, setDestinationNodeID] = useState<number>(-1);
    const [floor, setFloor] = useState<'20PP-1' | '22PP-3' | '22PP-4' | 'CH-1'>('20PP-1');

    function selectLocation(h: HospitalLocation) {
        console.log(h);
        setDestinationNodeID(h.node_id);
        if (h.building.charAt(1) == '0') {
            // 20 pp
            setFloor('20PP-1');
        } else if (h.building.charAt(1) == '2') {
            // 22 pp
            if (h.floor == 3) {
                setFloor('22PP-3');
            } else {
                setFloor('22PP-4');
            }
        } else {
            setFloor('CH-1');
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
    const [userAddress, setUserAddress] = useState<string>('');

    const [travelMode, setTravelMode] = useState<ComputeRoutesOptions['travelMode']>('DRIVE');

    const [selectedBuilding, setSelectedBuilding] = useState('PP');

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

    return (
        <main className="flex relative">
            <MapButton
                text1="Google Map"
                text2="Hospital Map"
                onClick1={() => setTabState(true)}
                onClick2={() => setTabState(false)}
            />
            {tabState ? (
                <GoogleMap
                    userLocation={userLocation}
                    destinationLocation={hospitalLocation}
                    travelMode={travelMode}
                >
                    <div className="absolute left-0 top-0 m-4 p-2 gap-2 flex flex-col bg-white shadow-sm rounded-2xl">
                        <div className="flex gap-2">
                            <div className="flex flex-col items-center justify-evenly mt-2">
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
                                    options={[
                                        {
                                            label: 'Patriot Place',
                                            value: 'PP',
                                        },
                                        {
                                            label: 'Chestnut Hill',
                                            value: 'CH',
                                        },
                                    ]}
                                    onChange={(e) =>
                                    {
                                        setHospitalLocation(e.target.value == 'PP' ? hospitalLocations.patriotPlace : hospitalLocations.chestnutHill);
                                        setSelectedBuilding(e.target.value);
                                        setFloor(e.target.value == 'PP' ? '20PP-1' : 'CH-1');
                                    }
                                    }
                                />
                            </div>
                        </div>
                        <Select
                            options={[
                                { label: 'Driving', value: 'DRIVE' },
                                { label: 'Bicycling', value: 'BICYCLE' },
                                { label: 'Walking', value: 'WALK' },
                                { label: 'Transit', value: 'TRANSIT' },
                            ]}
                            onChange={(e) =>
                                setTravelMode(e.target.value as ComputeRoutesOptions['travelMode'])
                            }
                        />
                    </div>
                </GoogleMap>
            ) : (
                <div className="bg-[#C3F1D5] w-full">
                    <div className="mx-auto my-0 w-fit">
                        <Canvas
                            destinationNodeID={destinationNodeID}
                            isEditor={false}
                            floor={floor}
                        >
                            <Directory onSelect={selectLocation} selectedBuilding={selectedBuilding} />
                        </Canvas>
                    </div>
                </div>
            )}
        </main>
    );
};

export default Map;
