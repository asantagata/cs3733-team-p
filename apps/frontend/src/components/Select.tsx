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
                    className="flex p-2 gap-2 w-full justify-between rounded-lg bg-background-100 hover:bg-background-200 dark:bg-background-800 dark:hover:bg-background-700 cursor-pointer transition-colors duration-200"
                >
                    <span
                        className={
                            selected.value ? '' : 'text-background-400 dark:text-background-500'
                        }
                    >
                        {selected.label}
                    </span>
                    <ChevronsUpDown className="stroke-background-400 dark:stroke-background-500" />
                </ListboxButton>
                <ListboxOptions
                    transition
                    className={`absolute z-10 w-full flex flex-col p-1 ${
                        positionAbove ? 'bottom-full mb-1' : 'top-full mt-1'
                    } rounded-xl bg-background-50 dark:bg-background-900 shadow hover:cursor-pointer focus:outline-hidden duration-200 ease-out data-[closed]:transform-[scale(95%)] data-[closed]:opacity-0 max-h-80 overflow-auto`}
                >
                    {options.map((option, idx) => (
                        <ListboxOption
                            className="px-2 py-1.5 rounded-lg hover:bg-background-100 dark:hover:bg-background-800 transition-colors duration-100"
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
