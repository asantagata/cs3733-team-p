import { ChangeEvent, KeyboardEvent } from 'react';
import { Input as HeadlessInput, Textarea as HeadlessTextarea } from '@headlessui/react';

interface Props {
    type?: 'text' | 'email' | 'tel' | 'password' | 'search' | 'url' | 'long' | string;
    placeholder?: string;
    name?: string;
    value?: string;
    disabled?: boolean;
    onChange: (event: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLTextAreaElement>) => void;
    onKeyDown?: (event: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    className?: string;
}

const Input = ({
    type,
    placeholder,
    value,
    disabled,
    onChange,
    onKeyDown,
    className,
    name,
}: Props) => {
    const style = `rounded-lg p-2 placeholder-background-400 bg-background-200 dark:bg-background-800 focus:outline-2 -outline-offset-1 outline-accent-500 transition-colors duration-200 ${className}`;

    return type === 'long' ? (
        <HeadlessTextarea
            className={style}
            placeholder={placeholder}
            name={name}
            value={value}
            disabled={disabled}
            onChange={onChange}
            onKeyDown={onKeyDown}
        />
    ) : (
        <HeadlessInput
            className={style}
            type={type}
            placeholder={placeholder}
            name={name}
            value={value}
            disabled={disabled}
            onChange={onChange}
            onKeyDown={onKeyDown}
        />
    );
};

export default Input;
