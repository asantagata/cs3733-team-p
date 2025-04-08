import { FC } from 'react';

interface Props {
    elements: string[][];
    headers: string[];
    caption?: string;
    className?: string;
}

const Table: FC<Props> = ({
     elements, headers, caption, className
 }) => {
    const td = 'p-3';
    return (
        <table className={className}>
            <caption>{caption}</caption>
            <thead>
                <tr>
                    {...headers.map((x) => <th className='p-3'>{x}</th>)}
                </tr>
            </thead>
            <tbody>
                {...elements.map((x) => <tr className="odd:bg-gray-50">
                    {...x.map((y) => <td className='p-3'>{y}</td>)}
                </tr>)}
            </tbody>
        </table>
    );
}

export default Table;
