import { FC } from 'react';
import Input from './Input';
import Button from './Button';
import Select, { SelectOption } from './Select';
import { TravelMode } from '../google-maps';
import { LocateFixed, Circle, EllipsisVertical, MapPin, SendHorizonal } from 'lucide-react';
import { BuildingAbbr } from '../routes/Map.tsx';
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
                        onClick={handleAddressSubmit}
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
                        popupBody="On"
                        buttonVariant="flat"
                    />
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
