import { FC, ChangeEvent } from 'react';

interface Props {
    type?: 'text' | 'email' | 'tel' | 'password' | 'search' | 'url' | string;
    placeholder?: string;
    value: string;
    disabled?: boolean;
    onChange: (event: ChangeEvent<HTMLInputElement>) => void;
    className?: string;
}

const Input: FC<Props> = ({ type, placeholder, value, disabled, onChange, className }) => (
    <input
        className={`rounded-lg p-2 placeholder-gray-400 bg-gray-200 hover:bg-gray-300 transition-colors duration-100 focus:outline-blue-500" ${className}`}
        type={type}
        placeholder={placeholder}
        value={value}
        disabled={disabled}
        onChange={onChange}
    />
);

export default Input;
