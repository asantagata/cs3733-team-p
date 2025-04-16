import { FC, useState } from 'react';

interface Props {
    name?: string;
    options: {
        label: string;
        value: string;
    }[];
    disabled?: boolean;
    onChange?: (event: React.ChangeEvent<HTMLSelectElement>) => void;
    className?: string;
    showDefault?: boolean;
    defaultValue?: string;
}

const Select: FC<Props> = ({ className, onChange, name, disabled, showDefault, defaultValue, ...options }) => {
    const [showingDefault, setShowingDefault] = useState(showDefault ?? false);

    return (
        <select
            className={`bg-gray-200 hover:bg-gray-300 transition-colors duration-200 rounded-lg p-2 ${className}`}
            name={name}
            disabled={disabled}
            onChange={(e) => {
                setShowingDefault(false);
                if (onChange != undefined)
                    onChange(e);
            }}
        >
            {showingDefault && <option key={defaultValue ?? ''} value={defaultValue ?? ''}>Please Select...</option>}
            {options.options.map((option) => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    );
};

export default Select;
