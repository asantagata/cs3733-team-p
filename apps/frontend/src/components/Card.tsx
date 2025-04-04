import { FC, ReactNode } from 'react';

interface Props {
    children: ReactNode;
    className?: string;
}

const Card: FC<Props> = ({ children, className }) => {
    return (
        <div
            className={`p-8 rounded-xl border-1 border-gray-200 shadow-sm ${className}`}
        >
            {children}
        </div>
    );
};

export default Card;
