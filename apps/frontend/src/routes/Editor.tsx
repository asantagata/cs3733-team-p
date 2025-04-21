import { FC, useState } from 'react';
import Canvas from '../components/Canvas.tsx';
import EditorSidebar from '../components/EditorSidebar.tsx';

const Editor: FC = () => {
    type floorType = 'PP-1' | 'PP-3' | 'PP-4' | 'CH-1';
    const [location, setLocation] = useState<floorType>('PP-1')

    return (
        <main>
            <div className='bg-white p-2 fixed m-2 rounded-lg shadow-sm z-10'>
                <select onChange={(e) => setLocation(e.target.value as floorType)}>
                    <option value='PP-1'>Patriot Place, 1st floor</option>
                    <option value='PP-3'>Patriot Place, 3rd floor</option>
                    <option value='PP-4'>Patriot Place, 4th floor</option>
                    <option value='CH-1'>Chestnut Hill, 1st floor</option>
                </select>
            </div>
            <div className='bg-[#C3F1D5] w-full'>
                <div className='mx-auto my-0 w-fit'>
                    <Canvas floor={location} isEditor={true} />
                </div>
            </div>
        </main>
    )
}

export default Editor;
