import { FC, ChangeEvent } from 'react';

interface Props {
    type?: 'text' | 'email' | 'tel' | 'password' | 'search' | 'url' | string;
    placeholder?: string;
    value?: string;
    disabled?: boolean;
    onChange: (event: ChangeEvent<HTMLInputElement>) => void;
    className?: string;
    name?: string;
}

const Input: FC<Props> = ({ type, placeholder, value, disabled, onChange, className, name }) => (
    <input
        className={`rounded-lg p-2 placeholder-gray-400 bg-gray-100 hover:bg-gray-200 focus:bg-gray-200 border-1 border-gray-200 hover:border-gray-300 focus:outline-2 -outline-offset-1 outline-accent-500 transition-colors duration-200" ${className}`}
        type={type}
        placeholder={placeholder}
        value={value}
        disabled={disabled}
        onChange={onChange}
        name={name}
    />
);

export default Input;
