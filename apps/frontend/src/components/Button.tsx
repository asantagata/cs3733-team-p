import { FC, MouseEvent, JSX } from 'react';

interface Props {
    type?: 'button' | 'submit' | 'reset';
    variant: 'regular' | 'flat' | 'suggested' | 'destructive';
    rounded?: boolean;
    icon?: JSX.Element;
    text?: string;
    title?: string;
    disabled?: boolean;
    onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
    className?: string;
}

const Button: FC<Props> = ({
    type,
    variant,
    rounded,
    icon,
    text,
    title,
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

    const contentStyles = (() => {
        if (icon && text)
            return `flex gap-2 items-center justify-center ${rounded ? 'pl-4 pr-5 py-3' : 'pl-2 pr-3 py-2'}`;

        if (icon && !text) return 'flex items-center justify-center p-2';

        return rounded ? 'px-5 py-3' : 'px-3 py-2';
    })();

    return (
        <button
            className={`cursor-pointer transition-colors duration-200 ${text && 'font-bold'} ${rounded ? 'rounded-full' : 'rounded-lg'} ${contentStyles} ${variantStyles[variant]} ${className}`}
            type={type}
            title={title}
            disabled={disabled}
            onClick={onClick}
        >
            {icon && <span>{icon}</span>}
            {text && <span>{text}</span>}
        </button>
    );
};

export default Button;
