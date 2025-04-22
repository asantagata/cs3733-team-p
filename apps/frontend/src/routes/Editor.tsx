import { FC, useState } from 'react';
import Canvas from '../components/Canvas.tsx';
import Select, { SelectOption } from '../components/Select.tsx';
import { BuildingFloorAbbr, buildingFloors } from './Map.tsx';

const Editor: FC = () => {
    const options = buildingFloors.map((x) => {
        return {value: x.abbr, label: x.long}
    })

    const [locationOption, setLocationOption] = useState<SelectOption<BuildingFloorAbbr>>(options[0])

    return (
        <main>
            <div className='bg-white p-2 fixed m-2 rounded-2xl shadow-sm z-20'>
                <Select selected={locationOption}
                        setSelected={(option: SelectOption<BuildingFloorAbbr>) => setLocationOption(option)}
                        options={options}/>

            </div>
            <div className='bg-[#C3F1D5] w-full'>
                <div className='mx-auto my-0 w-fit'>
                    <Canvas floor={locationOption.value} isEditor={true} />
                </div>
            </div>
        </main>
    )
}

export default Editor;
