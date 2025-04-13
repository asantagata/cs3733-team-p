import { FC, MouseEvent, JSX } from 'react';

interface MapButtonProps {
    text1?: string;
    text2?: string;
    onClick1?: (event: MouseEvent<HTMLButtonElement>) => void;
    onClick2?: (event: MouseEvent<HTMLButtonElement>) => void;
    className1?: string;
    className2?: string;
}

const MapButton: FC<MapButtonProps> = ({
                                           text1,
                                           text2,
                                           onClick1,
                                           onClick2,
                                           className1,
                                           className2,
                                       }) => {
    const style = 'fixed my-2.5 z-20 font-extrabold border border-transition-colors border-5 border-accent-500 duration-200 px-4 py-2 text-white bg-accent-500 hover:bg-accent-400 hover:cursor-pointer whitespace-nowrap';

    return (
        <>
            <button
                className={`right-28 border-r-0 rounded-l-lg ${style} ${className1}`}
                type="button"
                onClick={onClick1}
            >
                {text1 && <span>{text1}</span>}
            </button>
            <button
                className={`right-0 border-l-0 rounded-r-lg ${style} ${className2}`}
                type="button"
                onClick={onClick2}
            >
                {text2 && <span>{text2}</span>}
            </button>
        </>
    );
};

export default MapButton;
