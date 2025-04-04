import { FC, JSX } from 'react';

interface Props {
    variant: 1 | 2 | 3 | 4 | 5 | 6;
    text: string;
    className?: string;
}

const H: FC<Props> = ({ variant, text, className }) => {
    const Tag: keyof JSX.IntrinsicElements = `h${variant}`;
    const variantStyles = {
        1: 'text-9xl font-black',
        2: 'text-7xl font-black',
        3: 'text-5xl font-extrabold',
        4: 'text-3xl font-extrabold',
        5: 'text-xl font-bold',
        6: 'text-base font-bold',
    };

    return (
        <Tag className={`${variantStyles[variant]} ${className}`}>{text}</Tag>
    );
};

export default H;
