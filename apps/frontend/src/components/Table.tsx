import { FC } from 'react';
import Button from './Button';
import {API_ROUTES} from "common/src/constants.ts";
import axios from "axios";

interface Props {
    elements: string[][];
    headers: string[];
    onDelete?: (id: string) => void;
    caption?: string;
    className?: string;
}

const Table: FC<Props> = ({
     elements, headers, caption, className, onDelete
 }) => {
    const td = 'p-3';

    return (
        <table className={className}>
            <caption>{caption}</caption>
            <thead>
                <tr>
                    {...headers.map((x) => <th className='p-3'>{x}</th>)}
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {...elements.map((x) => <tr className="odd:bg-gray-50">
                    {...x.map((y) => <td className='p-3'>{y}</td>)}
                    {onDelete && (
                        <td><Button variant={"destructive"} text={"Delete"} onClick={() => (onDelete(x[0]))} /></td>
                    )}
                </tr>)}
            </tbody>
        </table>
    );
}

export default Table;
