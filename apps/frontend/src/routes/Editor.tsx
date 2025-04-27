import { FC, useState } from 'react';
import Canvas from '../components/Canvas.tsx';
import H from '../components/H.tsx';
import Select, { SelectOption } from '../components/Select.tsx';
import { BuildingFloorAbbr, buildingFloors } from '../buildings.ts';
import { nodeTypes } from '../canvas-routing.ts';

const Editor: FC = () => {
    const options = buildingFloors.map((x) => {
        return {value: x.abbr, label: x.long}
    })

    const [locationOption, setLocationOption] = useState<SelectOption<BuildingFloorAbbr>>(options[0])

    return (
        <main>
            <div className='bg-white p-2 fixed m-4 rounded-2xl shadow-sm z-20'>
                <Select selected={locationOption}
                        setSelected={(option: SelectOption<BuildingFloorAbbr>) => setLocationOption(option)}
                        options={options}/>

            </div>
            <div className='bg-[#C3F1D5] w-full'>
                <div className='mx-auto my-0 w-fit pr-8'>
                    <Canvas floor={locationOption.value} isEditor={true} />
                </div>
            </div>
            <div className='bg-white p-2 fixed m-4 rounded-2xl shadow-sm z-20 left-0 bottom-0 flex flex-col gap-2'>
                <H variant={6} text='Key' className='text-center' />
                {nodeTypes.map((x) =>
                    <div className='flex gap-2 items-center'>
                        <div className='rounded-full w-4 h-4' style={{background: x.color}}></div>
                        <p>{x.label}</p>
                    </div>)}
            </div>
        </main>
    )
}

export default Editor;
