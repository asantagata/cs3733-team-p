import { FC } from 'react';
import Button from './Button';
import { X } from 'lucide-react';

interface Props {
    elements: string[][];
    headers: string[];
    onDelete?: (id: string) => void;
    caption?: string;
    className?: string;
}

const Table: FC<Props> = ({ elements, headers, caption, onDelete, className }) => (
    <table className={`w-full text-center border-collapse ${className}`}>
        <caption>{caption}</caption>
        <thead>
            <tr className="[&>th]:text-sm [&>th]:p-3">
                {headers.map((header, index) => (
                    <th key={`header-${index}`}>{header}</th>
                ))}
                {onDelete && (<th>Actions</th>)}
            </tr>
        </thead>
        <tbody>
            {elements.map((row, rowIndex) => (
                <tr key={`row-${row[0]}-${rowIndex}`} className="odd:bg-gray-50 [&>td]:p-3">
                    {row.map((cell, cellIndex) => (
                        <td key={`cell-${rowIndex}-${cellIndex}`}>{cell}</td>
                    ))}
                    <td>
                        {onDelete && (
                            <Button
                                className="m-auto"
                                variant={'destructive'}
                                icon={<X />}
                                onClick={() => onDelete(row[0])}
                            />
                        )}

                    </td>
                </tr>
            ))}
        </tbody>
    </table>
);

export default Table;
