import { FC } from 'react';
import { Check } from 'lucide-react';

interface Props {
    label?: string;
    checked: boolean;
    disabled?: boolean;
    onChange: (checked: boolean) => void;
    className?: string;
}

const Checkbox: FC<Props> = ({ label, checked, onChange, disabled, className }) => {
    return (
        <label className={`flex gap-2 items-center select-none ${className}`}>
            <div>
                <input
                    className="hidden"
                    type="checkbox"
                    checked={checked}
                    disabled={disabled}
                    onChange={(e) => onChange(e.target.checked)}
                />
                <div
                    className={`w-5 h-5 rounded-sm flex items-center justify-center border-1 border-gray-200 hover:border-gray-300 transition-colors duration-200
                        ${checked ? 'bg-accent-500 hover:bg-accent-400 border-hidden' : 'bg-gray-100 hover:bg-gray-200'}`}
                >
                    {checked && <Check className="w-4 h-4 stroke-3 text-white" />}
                </div>
            </div>
            {label && <span>{label}</span>}
        </label>
    );
};

export default Checkbox;
