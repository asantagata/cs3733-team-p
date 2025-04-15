import { FC, ReactNode } from 'react';

interface Props {
    children?: ReactNode;
    className?: string;
}

const Card: FC<Props> = ({ children, className }) => (
    <div className={`rounded-2xl bg-white shadow-sm ${className}`}>{children}</div>
);

export default Card;
