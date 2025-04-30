import { FC, useEffect, useRef, useState } from 'react';
import { Listbox, ListboxButton, ListboxOptions, ListboxOption } from '@headlessui/react';
import { ChevronsUpDown } from 'lucide-react';

export interface SelectOption<T> {
    label: string;
    value: T;
}

interface Props<T> {
    selected: SelectOption<T>;
    setSelected: (value: SelectOption<T>) => void;
    options: SelectOption<T>[];
    disabled?: boolean;
    className?: string;
}

const Select = <T,>({
    selected,
    setSelected,
    options,
    disabled,
    className,
}: Props<T>): JSX.Element => {
    const [positionAbove, setPositionAbove] = useState(false);
    const buttonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const checkPosition = () => {
            if (buttonRef.current) {
                const rect = buttonRef.current.getBoundingClientRect();
                const spaceBelow = window.innerHeight - rect.bottom;

                const estimatedDropdownHeight = Math.min(options.length * 36, 320);
                setPositionAbove(spaceBelow < estimatedDropdownHeight);
            }
        };

        checkPosition();
        window.addEventListener('resize', checkPosition);
        return () => window.removeEventListener('resize', checkPosition);
    }, [options.length]);

    return (
        <Listbox value={selected} onChange={setSelected} disabled={disabled}>
            <div className={`relative ${className}`}>
                <ListboxButton
                    ref={buttonRef}
                    className="flex p-2 gap-2 w-full justify-between rounded-lg bg-gray-200 hover:bg-gray-300 cursor-pointer transition-colors duration-200"
                >
                    <span className={selected.value ? '' : 'text-gray-400'}>{selected.label}</span>
                    <ChevronsUpDown className="stroke-gray-400" />
                </ListboxButton>
                <ListboxOptions
                    transition
                    className={`absolute z-10 w-full flex flex-col p-1 ${
                        positionAbove ? 'bottom-full mb-1' : 'top-full mt-1'
                    } rounded-xl bg-white shadow hover:cursor-pointer focus:outline-hidden duration-200 ease-out data-[closed]:transform-[scale(95%)] data-[closed]:opacity-0 max-h-80 overflow-auto`}
                >
                    {options.map((option, idx) => (
                        <ListboxOption
                            className="px-2 py-1.5 rounded-lg hover:bg-gray-100 transition-colors duration-100"
                            key={idx}
                            value={option}
                        >
                            {option.label}
                        </ListboxOption>
                    ))}
                </ListboxOptions>
            </div>
        </Listbox>
    );
};

export default Select;
