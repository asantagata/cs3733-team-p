import { FC, MouseEventHandler } from 'react';

interface Props {
    type?: 'button' | 'submit' | 'reset';
    variant: 'regular' | 'flat' | 'suggested' | 'destructive';
    text: string;
    disabled?: boolean;
    onClick?: MouseEventHandler<HTMLButtonElement>;
    className?: string;
}

const Button: FC<Props> = ({ type, variant, text, disabled, onClick, className }: Props) => {
    const variantStyles = {
        regular: 'bg-gray-200 hover:bg-gray-300',
        flat: 'hover:bg-gray-200',
        suggested: 'text-white bg-blue-500 hover:bg-blue-400',
        destructive: 'text-red-500 bg-red-100 hover:bg-red-200',
    };

    return (
        <button
            className={`font-bold px-4 py-2 rounded-lg transition-colors duration-100 ${variantStyles[variant]} ${className}`}
            type={type}
            disabled={disabled}
            onClick={onClick}
        >
            {text}
        </button>
    );
};

export default Button;
