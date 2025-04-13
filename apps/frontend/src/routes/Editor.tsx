import { FC, useState } from 'react';
import Card from '../components/Card.tsx';
import Canvas from '../components/Canvas.tsx';

const Editor: FC = () => {
    const [location, setLocation] = useState('20PP-1')

    return (
        <main>
            <div className='bg-white p-2 fixed m-2 rounded-lg shadow-sm'>
                <select onChange={(e) => setLocation(e.target.value)}>
                    <option value='20PP-1'>20 Patriot Place, 1st floor</option>
                    <option value='22PP-3'>22 Patriot Place, 3rd floor</option>
                    <option value='22PP-4'>22 Patriot Place, 4th floor</option>
                    <option value='CH-1'>Chestnut Hill, 1st floor</option>
                </select>
            </div>
            <div className='bg-[#C3F1D5] w-full'>
                <div className='mx-auto my-0 w-fit'>
                    <Canvas routeName={location} key={location} />
                </div>
            </div>
        </main>
    )
}

export default Editor;
