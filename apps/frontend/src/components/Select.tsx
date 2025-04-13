import { FC } from 'react';

interface Props {
    name?: string;
    options: {
        label: string;
        value: string;
    }[];
    disabled?: boolean;
    onChange?: (event: React.ChangeEvent<HTMLSelectElement>) => void;
    className?: string;
}

const Select: FC<Props> = ({ className, onChange, name, disabled, ...options }) => {
    return (
        <select
            className={`bg-gray-200 hover:bg-gray-300 transition-colors duration-200 rounded-lg p-2 ${className}`}
            name={name}
            disabled={disabled}
            onChange={onChange}
        >
            {options.options.map((option) => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    );
};

export default Select;
