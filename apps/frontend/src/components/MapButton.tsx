import { FC, MouseEvent, useState } from 'react';
import Button from './Button';

interface MapButtonProps {
    text1?: string;
    text2?: string;
    onClick1: (event: MouseEvent<HTMLButtonElement>) => void;
    onClick2: (event: MouseEvent<HTMLButtonElement>) => void;
}

const MapButton: FC<MapButtonProps> = ({ text1, text2, onClick1, onClick2 }) => {
    const [active, setActive] = useState(true);

    const variant1 = active ? 'regular' : 'flat';
    const variant2 = active ? 'flat' : 'regular';

    const handleClick1 = (event: MouseEvent<HTMLButtonElement>) => {
        setActive(true);
        onClick1(event);
    };

    const handleClick2 = (event: MouseEvent<HTMLButtonElement>) => {
        setActive(false);
        onClick2(event);
    };

    return (
        <div className="absolute right-0 top-0 z-10 flex m-4 p-1 gap-1 rounded-xl bg-white shadow-sm">
            <Button variant={variant1} text={text1} onClick={handleClick1} />
            <Button variant={variant2} text={text2} onClick={handleClick2} />
        </div>
    );
};

export default MapButton;
