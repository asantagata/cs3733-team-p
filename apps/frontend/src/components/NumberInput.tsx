import { FC, ChangeEvent } from 'react';

interface Props {
    placeholder?: string;
    value: number;
    name?: string;
    disabled?: boolean;
    onChange: (event: ChangeEvent<HTMLInputElement>) => void;
    className?: string;
    min?: number;
    max?: number;
    step?: number;
}

const NumberInput: FC<Props> = ({ placeholder, name, value, disabled, onChange, className, min, max, step }) => (
    <input
        name={name}
        className={`rounded-lg p-2 placeholder-gray-400 bg-gray-100 hover:bg-gray-200 focus:bg-gray-200 border-1 border-gray-200 hover:border-gray-300 focus:outline-2 -outline-offset-1 outline-accent-500 transition-colors duration-200" ${className}`}
        type='number'
        placeholder={placeholder}
        disabled={disabled}
        onChange={(e) => {
            if ((min == undefined || Number(e.target.value) >= min)
                && (max == undefined || Number(e.target.value) <= max)) {
                onChange(e)
            }
        }}
        min={min}
        max={max}
        step={step}
    />
);

export default NumberInput;
