import { FC } from 'react';
import { ServiceRequest } from '../routes/Requests.tsx';

interface Props {
    requests: ServiceRequest[];
    caption: string;
}

const SanitationRequestTable: FC<Props> = ({
                                                     requests,
                                                     caption,
                                                 }: {
    requests: ServiceRequest[];
    caption: string;
}) => {
    const td = 'p-3';

    return (
        <table className="m-auto">
            <caption className="text-lg font-bold">{caption}</caption>
            <thead>
            <tr>
                <th className={td}>SanitationIssueDescription</th>
                <th className={td}>Location</th>
                <th className={td}>Expected Time</th>
                <th className={td}>Assigned Employee</th>
            </tr>
            </thead>
            <tbody>
            {...requests.map((r) => (
                <tr className="odd:bg-gray-50">
                    <td className={td}>{r.sanitationissuedescription}</td>
                    <td className={td}>{r.location}</td>
                    <td className={td}>{r.expectedTime}</td>
                    <td className={td}>{r.needEmployee ? r.employeeUsername : ''}</td>
                </tr>
            ))}
            </tbody>
        </table>
    );
};

export default SanitationRequestTable;
