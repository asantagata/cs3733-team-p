import { FC, ChangeEvent, KeyboardEvent } from 'react';

interface Props {
    type?: 'text' | 'email' | 'tel' | 'password' | 'search' | 'url' | string;
    placeholder?: string;
    name?: string;
    value?: string;
    disabled?: boolean;
    onChange: (event: ChangeEvent<HTMLInputElement>) => void;
    onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void;
    className?: string;
}

const Input: FC<Props> = ({
    type,
    placeholder,
    value,
    disabled,
    onChange,
    onKeyDown,
    className,
    name,
}) => (
    <input
        className={`rounded-lg p-2 placeholder-gray-400 bg-gray-200 focus:outline-2 -outline-offset-1 outline-accent-500 transition-colors duration-200" ${className}`}
        type={type}
        placeholder={placeholder}
        name={name}
        value={value}
        disabled={disabled}
        onChange={onChange}
        onKeyDown={onKeyDown}
    />
);

export default Input;
