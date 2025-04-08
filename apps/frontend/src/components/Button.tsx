import { FC, MouseEvent, JSX } from 'react';

interface Props {
    type?: 'button' | 'submit' | 'reset';
    variant: 'regular' | 'flat' | 'suggested' | 'destructive';
    rounded?: boolean;
    icon?: JSX.Element;
    text?: string;
    disabled?: boolean;
    onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
    className?: string;
}

const Button: FC<Props> = ({
    type,
    variant,
    rounded,
    text,
    icon,
    disabled,
    onClick,
    className,
}) => {
    const variantStyles = {
        regular: 'bg-gray-200 hover:bg-gray-300 active:bg-gray-400',
        flat: 'hover:bg-gray-200 active:bg-gray-300',
        suggested: 'text-white bg-accent-500 hover:bg-accent-400 active:bg-accent-600',
        destructive: 'text-red-500 bg-red-100 hover:bg-red-200 active:bg-red-300',
    };

    return (
        <button
            className={`font-bold transition-colors duration-200 ${rounded ? 'rounded-full px-6 py-3' : 'rounded-lg px-4 py-2'} ${variantStyles[variant]} ${className}`}
            type={type}
            disabled={disabled}
            onClick={onClick}
        >
            {icon && <span>{icon}</span>}
            {text && <span>{text}</span>}
        </button>
    );
};

export default Button;
