import Input from './Input';
import Button from './Button';
import Select, { SelectOption } from './Select';
import { ComputeRoutesOptions } from '../routes-api.ts';
import { LocateFixed, Circle, EllipsisVertical, MapPin, SendHorizonal } from 'lucide-react';
import { BuildingAbbr } from '../routes/Map.tsx';

interface Props {
    userAddress: string;
    setUserAddress: (address: string) => void;
    handleAddressSubmit: () => void;
    getCurrentLocation: () => void;
    selectedBuilding: SelectOption<BuildingAbbr>;
    setSelectedBuilding: (option: SelectOption<BuildingAbbr>) => void;
    buildingOptions: SelectOption<BuildingAbbr>[];
    travelMode: SelectOption<ComputeRoutesOptions['travelMode']>;
    setTravelMode: (mode: SelectOption<ComputeRoutesOptions['travelMode']>) => void;
    travelModeOptions: SelectOption<ComputeRoutesOptions['travelMode']>[];
}

const GoogleMapUI = ({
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
}: Props) => (
    <div className="absolute left-0 top-0 m-4 p-2 gap-2 flex flex-col w-80 bg-white shadow-sm rounded-2xl">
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
                        className="rounded-l-none mr-2"
                        variant="suggested"
                        icon={<SendHorizonal />}
                        onClick={handleAddressSubmit}
                    />
                    <Button variant="flat" icon={<LocateFixed />} onClick={getCurrentLocation} />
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
