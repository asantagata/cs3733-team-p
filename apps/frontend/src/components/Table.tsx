import { FC, useState } from 'react';
import Button from './Button';
import { X, ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';

interface Props {
    elements: string[][];
    headers: string[];
    onDelete?: (id: string) => void;
    caption?: string;
    className?: string;
    placeholder?: string;
    customIDCol?: number;
    alignments?: boolean[];
}

const Table: FC<Props> = ({
    elements,
    headers,
    caption,
    onDelete,
    className,
    placeholder,
    customIDCol,
    alignments,
}) => {
    function unnullifyElements(e: string[][]) {
        return [...e.map((r) => r.map((c) => (c == null ? '' : c.toString())))];
    }

    const [myElements, setMyElements] = useState(unnullifyElements(elements));

    const [sortingCol, setSortingCol] = useState(-1);
    const [ascending, setAscending] = useState(true);
    function setSorting(idx: number) {
        if (sortingCol != idx) {
            setSortingCol(idx);
            setAscending(true);
            if (elements[0][idx] == '' || isNaN(+elements[0][idx]))
                myElements.sort((a, b) => +a[idx].localeCompare(b[idx]));
            else myElements.sort((a, b) => +(+a[idx] - +b[idx]));
        } else {
            if (ascending) {
                setAscending(false);
                if (elements[0][idx] == '' || isNaN(+elements[0][idx]))
                    myElements.sort((a, b) => -a[idx].localeCompare(b[idx]));
                else myElements.sort((a, b) => -(+a[idx] - +b[idx]));
            } else {
                setSortingCol(-1);
                setAscending(true);
                setMyElements(unnullifyElements(elements));
            }
        }
    }

    return (
        <div>
            <table className={`w-full text-center border-collapse ${className}`}>
                <caption>{caption}</caption>
                <thead className="text-accent-800 bg-background-100 dark:text-accent-200 dark:bg-background-900">
                    <tr className="[&>th]:text-sm [&>th]:p-3">
                        {headers.map((header, index) => (
                            <th key={`header-${index}`} onClick={() => setSorting(index)}>
                                <div className="flex items-center justify-center gap-1">
                                    <span>{header}</span>
                                    {sortingCol != index ? (
                                        <ChevronsUpDown
                                            strokeWidth={2.5}
                                            className="w-4 h-4 shrink-0"
                                        />
                                    ) : ascending ? (
                                        <ChevronUp strokeWidth={2.5} className="w-4 h-4 shrink-0" />
                                    ) : (
                                        <ChevronDown
                                            strokeWidth={2.5}
                                            className="w-4 h-4 shrink-0"
                                        />
                                    )}
                                </div>
                            </th>
                        ))}
                        {onDelete && <th>Actions</th>}
                    </tr>
                </thead>
                <tbody>
                    {myElements.map((row, rowIndex) => (
                        <tr
                            key={`row-${row[0]}-${rowIndex}`}
                            className="odd:bg-background-200 odd:dark:bg-background-800 [&>td]:p-3"
                        >
                            {row.map((cell, cellIndex) => (
                                <td
                                    key={`cell-${rowIndex}-${cellIndex}`}
                                    className={
                                        alignments == undefined
                                            ? ''
                                            : alignments[cellIndex]
                                              ? 'text-left'
                                              : 'text-center'
                                    }
                                >
                                    {cell.toString()}
                                </td>
                            ))}
                            <td>
                                {onDelete && (
                                    <Button
                                        className="m-auto"
                                        variant={'destructive'}
                                        icon={<X />}
                                        onClick={() => onDelete(row[customIDCol ?? 0])}
                                    />
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {elements.length == 0 && (
                <div className="text-background-500 text-center p-2">
                    {placeholder ?? 'No items found'}
                </div>
            )}
        </div>
    );
};

export default Table;
