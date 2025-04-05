import { FC, MouseEvent } from 'react';

interface Props {
    type?: 'button' | 'submit' | 'reset';
    variant: 'regular' | 'flat' | 'suggested' | 'destructive';
    text: string;
    disabled?: boolean;
    onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
    className?: string;
}

const Button: FC<Props> = ({ type, variant, text, disabled, onClick, className }) => {
    const variantStyles = {
        regular: 'bg-gray-200 hover:bg-gray-300 active:bg-gray-400',
        flat: 'hover:bg-gray-200 active:bg-gray-300',
        suggested: 'text-white bg-accent-500 hover:bg-accent-400 active:bg-accent-600',
        destructive: 'text-red-500 bg-red-100 hover:bg-red-200 active:bg-red-300',
    };

    return (
        <button
            className={`font-bold px-4 py-2 rounded-lg transition-colors duration-200 ${variantStyles[variant]} ${className}`}
            type={type}
            disabled={disabled}
            onClick={onClick}
        >
            {text}
        </button>
    );
};

export default Button;
