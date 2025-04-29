import { FC } from 'react';
import Input from './Input';
import Button from './Button';
import Select, { SelectOption } from './Select';
import { TravelMode } from '../google-maps';
import { LocateFixed, Circle, EllipsisVertical, MapPin, SendHorizonal } from 'lucide-react';
import { BuildingAbbr } from '../buildings.ts';
import HelpButton from './HelpButton.tsx';

interface Props {
    userAddress: string;
    setUserAddress: (address: string) => void;
    handleAddressSubmit: () => void;
    getCurrentLocation: () => void;
    selectedBuilding: SelectOption<BuildingAbbr>;
    setSelectedBuilding: (option: SelectOption<BuildingAbbr>) => void;
    buildingOptions: SelectOption<BuildingAbbr>[];
    travelMode: SelectOption<TravelMode>;
    setTravelMode: (mode: SelectOption<TravelMode>) => void;
    travelModeOptions: SelectOption<TravelMode>[];
}

const GoogleMapUI: FC<Props> = ({
    userAddress,
    setUserAddress,
    handleAddressSubmit,
    getCurrentLocation,
    selectedBuilding,
    setSelectedBuilding,
    buildingOptions,
    travelMode,
    setTravelMode,
    travelModeOptions,
}) => (
    <div className="p-2 gap-2 flex flex-col bg-white shadow-sm rounded-2xl">
        <div className="flex gap-2">
            <div className="flex flex-col items-center justify-evenly mt-1.5">
                <Circle width={14} height={14} strokeWidth={3} />
                <EllipsisVertical width={18} height={18} />
                <MapPin width={22} height={22} />
            </div>
            <div className="flex flex-col gap-2 flex-grow min-w-0">
                <div className="flex">
                    <Input
                        className="rounded-r-none -outline-offset-2 flex-grow min-w-0"
                        placeholder="Enter your address"
                        value={userAddress}
                        onChange={(e) => setUserAddress(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') handleAddressSubmit();
                        }}
                    />
                    <Button
                        className="rounded-l-none mr-2 hover:cursor-pointer"
                        variant="suggested"
                        icon={<SendHorizonal />}
                        onClick={() => handleAddressSubmit()}
                    />
                    <Button
                        variant="flat"
                        icon={<LocateFixed />}
                        onClick={getCurrentLocation}
                        className="hover:cursor-pointer"
                        title="Use Your Location"
                    />
                    <HelpButton
                        popupHeader="Navigation Page"
                        buttonVariant="flat"
                    >
                        <>
                            <p>Use the textbox to input the address you wish to navigate from. You can also use the target button to use your current location with your permission.</p><br/>
                            <p>Use the destination dropdown to select which hospital location you would like to navigate to. You can also select a department from the Directory below to automatically navigate to the hospital with that department.</p><br/>
                            <p>Use the method of travel dropdown to select which mode of transportation you would like to navigate by.</p><br/>
                            <p>You can also use the textbox at the top of the page to input commands to use the navigation page. Try typing "Navigate from Boston to Faulkner Hospital by biking" to test it out! You can also press the microphone button and say your command out loud to use voice commands.</p><br/>
                            <p>When you've arrived at the hospital, use the button at the top right of the page to switch to the hospital floor map. Choose your destination from the directory and follow the animated path to arrive at your destination.</p>
                        </>
                    </HelpButton>
                </div>
                <Select
                    selected={selectedBuilding}
                    setSelected={setSelectedBuilding}
                    options={buildingOptions}
                />
            </div>
        </div>
        <Select selected={travelMode} setSelected={setTravelMode} options={travelModeOptions} />
    </div>
);

export default GoogleMapUI;
