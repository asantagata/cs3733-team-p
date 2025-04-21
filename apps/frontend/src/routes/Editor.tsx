import { FC, useState } from 'react';
import Canvas from '../components/Canvas.tsx';
import Select, { SelectOption } from '../components/Select.tsx';

const Editor: FC = () => {
    type floorType = 'PP-1' | 'PP-3' | 'PP-4' | 'CH-1';
    const [locationOption, setLocationOption] = useState<SelectOption<floorType>>({value: 'PP-1', label: 'Patriot Place, 1st floor'})

    return (
        <main>
            <div className='bg-white p-2 fixed m-2 rounded-2xl shadow-sm z-20'>
                <Select selected={locationOption}
                        setSelected={(option: SelectOption<floorType>) => setLocationOption(option)}
                        options={[{value: 'PP-1', label: 'Patriot Place, 1st floor'},
                            {value: 'PP-3', label: 'Patriot Place, 3rd floor'},
                            {value: 'PP-4', label: 'Patriot Place, 4th floor'},
                            {value: 'CH-1', label: 'Chestnut Hill, 1st floor'},
                        ]}/>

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
