import { FC } from 'react';
import { ServiceRequest } from '../routes/Requests.tsx';
import H from './H.tsx';
import Card from './Card.tsx';

interface Props {
    requests: ServiceRequest[];
    caption: string;
}

const RequestTable: FC<Props> = ({
    requests,
    caption,
}: {
    requests: ServiceRequest[];
    caption: string;
}) => {
    const td = 'p-3';

    return (
        <Card className="m-auto w-auto">
            <H variant={4} text="Pending Request Table" className="text-center mb-4" />
            <table className="m-auto">
                <thead>
                    <tr>
                        <th className={td}>Description/Request</th>
                        <th className={td}>Location</th>
                        <th className={td}>Expected Time</th>
                        <th className={td}>Assigned Employee</th>
                    </tr>
                </thead>
                <tbody>
                    {...requests.map((r) => (
                        <tr className="odd:bg-gray-50">
                            <td className={td}>{r.issueDescription? r.issueDescription : ''}</td>
                            <td className={td}>{r.locationName ? r.locationName : r.otherLocationName}</td>
                            <td className={td}>{r.expectedTime}</td>
                            <td className={td}>{r.username}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </Card>
    );
};

export default RequestTable;
